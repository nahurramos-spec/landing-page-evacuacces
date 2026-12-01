import { pathTo } from "./routes.js";

export function candidateFor(state, person, excluded = []) {
  const signs = person.needs.some(need => /gestual|señas/i.test(need));
  return state.brigadiers.filter(b => b.status === "available" && !excluded.includes(b.id))
    .sort((a,b) => Number(b.floor===person.floor)-Number(a.floor===person.floor)
      || (signs ? Number(b.signs)-Number(a.signs) : 0)
      || a.distance-b.distance)[0];
}
export function leastOccupied(state) {
  const floor = state.people[0].floor;
  return state.refuges.map(r => ({
    refuge:r, load:state.people.filter(p=>p.status==="refuge" && p.refuge===r.id).length,
    path:pathTo("Refugio "+r.id,state.route.obstructions)
  })).filter(({refuge:r,load,path})=>(r.floor??2)===floor && path && r.status==="Disponible" && load<r.capacity)
    .sort((a,b)=>a.load-b.load || a.path.distance-b.path.distance)[0]?.refuge;
}
export function floorCensus(state) {
  const floors=new Map();
  for(const p of state.people){
    const key=p.building+" · Piso "+p.floor;
    if(!floors.has(key)) floors.set(key,{sectors:new Set(),pending:0});
    const row=floors.get(key);row.sectors.add(p.sector);
    if(p.status!=="safe") row.pending++;
  }
  return Array.from(floors,([label,row])=>({label,pending:row.pending,
    clear:row.pending===0 && [...row.sectors].every(name=>state.sectors.find(s=>s.name===name)?.cleared)}));
}
export function incidents(state) {
  return state.events.filter(e=>["sensor","block","obstruction","priority","lossStart"].includes(e.action)
    || (e.action==="sos" && (e.failed || e.detail.startsWith("No se pudo enviar"))));
}
export function routeClock(s,now=Date.now()){
  const start=s.route.startedAt;
  if(!start) return null;
  const elapsed=Math.max(0,Math.floor(((s.route.endedAt || now)-start)/1000));
  const path=pathTo(s.route.destination,s.route.obstructions);
  if(!path) return {elapsed,remaining:null,late:true};
  const i=Math.min(path.nodes.length-1,Math.max(0,s.route.step-2));
  const remaining=s.route.endedAt ? 0 : Math.ceil(path.lengths.slice(i).reduce((a,b)=>a+b,0)/s.ppe.pace);
  return {elapsed,remaining,late:elapsed+remaining>s.ppe.margin*60};
}
