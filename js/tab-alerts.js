// La recepción se acredita únicamente al ejecutar el receptor en otra pestaña.
import {STORAGE_KEY} from "./state.js";
const tab = crypto.randomUUID(), prefix="evacuaccess-acuse:";
export function receipts(id){
  if(!id) return 0;
  try {return Object.keys(localStorage).filter(k=>k.startsWith(prefix+id+":")).length;}catch{return 0;}
}
export function listenAlerts(receive,onReceipt){
  window.addEventListener("storage",event=>{
    if(event.key!==STORAGE_KEY || !event.newValue) return;
    const incoming=JSON.parse(event.newValue), id=incoming.alert?.deliveryId;
    if(!id || !incoming.alert.active || (event.oldValue && JSON.parse(event.oldValue).alert?.deliveryId===id)) return;
    if(receive(incoming)) try{localStorage.setItem(prefix+id+":"+tab,String(Date.now()));}catch{}
  });
  window.addEventListener("storage",e=>{if(e.key?.startsWith(prefix)) onReceipt();});
}
