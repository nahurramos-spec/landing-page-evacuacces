// Todos los permisos se solicitan desde una acción explícita del usuario.
export function recordingSession(onSave, onStatus) {
  let recorder, stream, timer, generation = 0;
  function release() { clearTimeout(timer); stream?.getTracks().forEach(t=>t.stop()); stream=null; }
  function cancel() { generation++; if (recorder?.state==="recording") recorder.stop(); release(); recorder=null; }
  async function toggle() {
    if (recorder?.state==="recording") { recorder.stop(); return; }
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) { onStatus("Grabación no disponible en este navegador."); return; }
    const token=++generation;
    try {
      const input=await navigator.mediaDevices.getUserMedia({audio:true});
      if(token!==generation) { input.getTracks().forEach(t=>t.stop()); return; }
      stream=input;
      const mimeType=["audio/webm;codecs=opus","audio/mp4","audio/ogg;codecs=opus"].find(t=>MediaRecorder.isTypeSupported(t));
      recorder=new MediaRecorder(stream,{...(mimeType?{mimeType}:{}),audioBitsPerSecond:16000});
      const chunks=[], format=recorder.mimeType;
      recorder.ondataavailable=e=>{if(e.data.size) chunks.push(e.data);};
      recorder.onerror=()=>{cancel();onStatus("No se pudo grabar el mensaje.");};
      recorder.onstop=()=>{
        if(token!==generation) return;
        release(); recorder=null;
        const blob=new Blob(chunks,{type:format});
        if(!blob.size || blob.size>=50000) { onStatus("Grabación descartada: debe ocupar entre 1 y 49 999 bytes.");return; }
        const reader=new FileReader();
        reader.onload=()=>{if(token===generation) onSave({text:"Mensaje de voz · "+blob.size+" bytes",audio:reader.result,bytes:blob.size});};
        reader.onerror=()=>onStatus("No se pudo guardar el audio.");
        reader.readAsDataURL(blob);
      };
      recorder.start();
      onStatus("Grabando · pulsa para terminar. Máximo 12 segundos.");
      timer=setTimeout(()=>{if(recorder?.state==="recording") recorder.stop();},12000);
    } catch { if(token===generation){ cancel();onStatus("Micrófono no disponible o permiso denegado."); } }
  }
  return {toggle,cancel};
}
async function qrDecoder() {
  if (window.BarcodeDetector && (await BarcodeDetector.getSupportedFormats()).includes("qr_code"))
    return new BarcodeDetector({formats:["qr_code"]});
  await import("../assets/vendor/jsqr/jsQR.js");
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d", {willReadFrequently:true});
  return {detect(video) {
    const scale = Math.min(1, 720 / Math.max(video.videoWidth, video.videoHeight));
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    if (!canvas.width || !canvas.height) return [];
    context.drawImage(video, 0, 0, canvas.width, canvas.height);
    const frame = context.getImageData(0, 0, canvas.width, canvas.height);
    const code = window.jsQR(frame.data, frame.width, frame.height);
    return code ? [{rawValue:code.data}] : [];
  }};
}
export async function scanRefuge(video, id, signal, result) {
  let stream;
  const stop=()=>stream?.getTracks().forEach(t=>t.stop());
  signal.addEventListener("abort",stop,{once:true});
  try {
    const detector=await qrDecoder();
    if(signal.aborted) return;
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});
    if(signal.aborted) return;
    video.srcObject=stream;await video.play();
    while(!signal.aborted) {
      const hits=await detector.detect(video);
      if(signal.aborted) break;
      if(hits.some(hit=>hit.rawValue==="EVACUACCESS:DEMO:REFUGIO:"+id)) {result(true);break;}
      if(hits.length) result(false,"El código no corresponde al refugio seleccionado.");
      await new Promise(resolve=>setTimeout(resolve,250));
    }
  } catch(error){ if(!signal.aborted) result(false,error.message?.includes("lectura QR")?error.message:"Cámara no disponible o permiso denegado."); }
  finally {stop();signal.removeEventListener("abort",stop);}
}
