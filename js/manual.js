import {esc} from "./ui.js";
// Solo se incorporan fichas revisadas con permiso de reproducción.
// {title, source, profiles:[], staff, steps:[{text,imageData,alt}]}
// imageData es una ilustración embebida, disponible también en la copia offline.
const approvedGuides=[];
export function manual(person) {
  const needs=person?.needs || [];
  const guides=approvedGuides.filter(g=>g.profiles.some(n=>needs.includes(n)));
  const profile=needs.length?needs.map(esc).join(" · "):"Sin necesidades registradas";
  return `<section class="panel"><h2>Manual de transferencia</h2><p>Perfil de la misión: ${profile}</p>${guides.length?guides.map(g=>`<article><h3>${esc(g.title)}</h3><p>Fuente autorizada: ${esc(g.source)}</p><p>Personal necesario: ${esc(g.staff)}</p><ol>${g.steps.map(step=>`<li>${esc(step.text)}${step.imageData?`<img src="${esc(step.imageData)}" alt="${esc(step.alt)}">`:""}</li>`).join("")}</ol></article>`).join(""):"<p>No se ha incorporado un protocolo de transferencia validado por profesionales para este perfil.</p><p>Las ilustraciones, los pasos y el personal necesario quedan pendientes de autorización.</p>"}</section>`;
}
export function offlineManual(person) {
  // La copia descargable contiene únicamente el perfil, nunca el nombre ni la ubicación.
  return '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Manual de transferencia · EvacuAccess</title><main><h1>EvacuAccess · Consulta offline</h1>'+manual(person)+'</main></html>';
}
