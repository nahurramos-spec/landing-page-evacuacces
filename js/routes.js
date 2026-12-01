// Plano didáctico. Las dimensiones y pendientes pertenecen solo al escenario.
export const passages = [
  // origen, destino, metros, ancho cm, pendiente %, tipo
  ["Aula 204","Corredor norte",20,160,0,"pasillo"],
  ["Corredor norte","Rampa norte",24,150,0,"pasillo"],
  ["Rampa norte","Patio norte",36,145,6,"rampa"],
  ["Corredor norte","Patio norte",8,155,0,"escalera"],
  ["Aula 204","Patio norte",10,75,0,"pasillo"],
  ["Aula 204","Patio norte",15,160,14,"rampa"],
  ["Corredor norte","Refugio A",12,145,0,"pasillo"],
  ["Aula 204","Corredor sur",26,145,0,"pasillo"],
  ["Corredor sur","Refugio B",18,150,0,"pasillo"],
  ["Corredor sur","Rampa norte",30,140,0,"pasillo"],
  ["Aula 204","Patio norte",6,120,0,"ascensor"]
];
export function pathTo(destination, blocked = [], edges = passages) {
  const queue = [{nodes:["Aula 204"], distance:0}], visited = new Set();
  while (queue.length) {
    queue.sort((a,b)=>a.distance-b.distance);
    const path = queue.shift(), here = path.nodes.at(-1);
    if (visited.has(here)) continue;
    if (here === destination) return path;
    visited.add(here);
    for (const [a,b,length,width,slope,type] of edges) {
      if (type === "escalera" || type === "ascensor" || width < 90 || slope > 8) continue;
      const next = a === here ? b : b === here ? a : null;
      if (next && !blocked.includes(next) && !visited.has(next))
        queue.push({nodes:[...path.nodes,next],distance:path.distance+length});
    }
  }
  return null;
}
export function routeInstruction(route) {
  const path = pathTo(route.destination,route.obstructions);
  if (!path) return "Sin trayecto accesible disponible. Solicita asistencia.";
  const i = Math.max(0,route.step-2);
  if (i >= path.nodes.length-1) return "Llegada al destino del escenario.";
  const a=path.nodes[i], b=path.nodes[i+1];
  const edge=passages.find(([x,y])=>(a===x && b===y)||(a===y && b===x));
  return `Avanza ${edge[2]} metros hacia ${b}.`;
}
