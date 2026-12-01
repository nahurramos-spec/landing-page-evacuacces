import { esc, btn } from "./ui.js";
import {floorCensus} from "./scenario.js";
import { occupancy } from "./state.js";
export function map(s) {
  const refuge = (id) => {
    const r = s.refuges.find((x) => x.id === id);
    return `<div class="room refuge ${r.status === "En peligro" ? "hazard" : ""}"><b>Refugio ${id}</b><span class="${r.status === "Disponible" ? "safe-text" : "danger-text"}">${occupancy(s, id)}/${r.capacity}</span></div>`;
  };
  const room = (n, txt = "Libre") =>
    `<div class="room ${s.sectors[0].hazard && n === 204 ? "hazard" : ""}"><b>Aula ${n}</b><span class="${txt === "SOS" ? "danger-text" : "muted"}">${esc(txt)}</span></div>`;
  const locations=new Map();
  for(const p of s.people){
    const area=p.building+" · Piso "+p.floor+" · "+p.location;
    if(!locations.has(area)) locations.set(area,[]);
    locations.get(area).push(p);
  }
  const pins=[...locations].map(([area,people])=>`<section><h3>${esc(area)}</h3><div class="person-pins">${people.map(p=>{
    const needs=p.needs.join(" · ");
    const kind=p.needs.length>1?"multiple":/auditiva|señas/i.test(needs)?"auditiva":/visual/i.test(needs)?"visual":/movilidad/i.test(needs)?"motora":"base";
    return btn("marker",esc(p.name)+(p.priority?" · Prioridad":"")+" · "+esc(needs||"Sin necesidad registrada"),{kind:"outline pin-"+kind,payload:{type:"person",id:p.id}});
  }).join("")}</div></section>`).join("");
  return `<section class="map" data-hu="HU-32" aria-label="Plano de Edificio B, Piso 2"><h2>Plano operativo · Piso 2</h2><p class="map-note">Edificio B · Posiciones simuladas</p><div class="floorplan">${room(201)}${refuge("A")}${room(203)}${room(204, s.people[0].status === "safe" ? "A salvo" : "SOS")}<div class="hall"><span class="exit">Salida ←</span><span class="exit right">→ Salida</span><div class="route-line"></div><button type="button" class="marker b" data-action="marker" data-payload='{"type":"brigade"}' aria-label="B: brigadista, consultar asignación">B</button><button type="button" class="marker u" data-action="marker" data-payload='{"type":"person"}' aria-label="U: persona con discapacidad visual, consultar ficha">U</button>${s.people[0].status !== "safe" ? `<button type="button" class="marker s" data-action="marker" data-payload='{"type":"sos"}' aria-label="SOS: María López, necesidades auditiva y motora">!</button>` : ""}${s.route.blocked ? '<span class="elevator" aria-label="Ascensores bloqueados">×</span>' : ""}</div>${room(205)}${refuge("B")}${room(207)}${room(208)}</div><p class="map-legend"><span class="desktop-text">U Persona con necesidad de asistencia &nbsp; B Brigadista &nbsp; ! SOS activo &nbsp; — Ruta habilitada</span><span class="mobile-text">U Usuario · B Brigada · ! SOS</span></p>${s.people[0].priority ? `<p class="danger-text">Prioridad de prueba · ${esc(s.people[0].name)} · ${esc(s.people[0].location)}</p>` : ""}<details data-panel="personas-plano"><summary>Marcadores individuales · Posiciones de prueba</summary>${pins}</details>${s.role==="admin"?floorCensus(s).map(f=>`<p class="${f.clear?"safe-text":"muted"}">Edificio ${esc(f.label)} · ${f.clear?"Piso despejado":f.pending+" personas pendientes · Verificación de sectores pendiente"}</p>`).join(""):""}${s.sectors.filter(x=>x.cleared).map(x=>`<p class="panel success-panel">Sector ${esc(x.name)} despejado</p>`).join("")}${s.sectors[0].hazard ? '<p class="danger-text"><strong>Incendio · Piso 2 · Sector norte</strong></p>' : ""}${s.role==="admin" && location.hash==="#/brigadas"?`<div class="row stack-mobile">${s.sectors.map(sector=>`<section class="panel" data-drop-sector="${esc(sector.name)}"><h3>${esc(sector.name)}</h3>${s.brigadiers.filter(b=>b.sector===sector.name).map(b=>`<span draggable="true" data-drag-brigade="${b.id}" class="tag brigade-${b.status}">${esc(b.name)} · ${{available:"Disponible",mission:"En misión",offline:"Desconectado"}[b.status]}</span>`).join(" ")}</section>`).join("")}</div>`:""}</section>`;
}
