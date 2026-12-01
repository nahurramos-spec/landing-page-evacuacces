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
  const queue = [{nodes:["Aula 204"], distance:0,width:Infinity,slope:0,lengths:[]}];
  while (queue.length) {
    queue.sort((a,b)=>b.width-a.width || a.slope-b.slope || a.distance-b.distance);
    const path = queue.shift(), here = path.nodes.at(-1);
    if (here === destination) return path;
    for (const [a,b,length,width,slope,type] of edges) {
      if (type === "escalera" || type === "ascensor" || width < 90 || slope > 8) continue;
      const next = a === here ? b : b === here ? a : null;
      if (next && !blocked.includes(next) && !path.nodes.includes(next))
        queue.push({nodes:[...path.nodes,next],distance:path.distance+length,width:Math.min(path.width,width),slope:Math.max(path.slope,slope),lengths:[...path.lengths,length]});
    }
  }
  return null;
}
export function routeInstruction(route) {
  const path = pathTo(route.destination,route.obstructions);
  if (!path) return "Sin trayecto accesible disponible. Solicita asistencia.";
  const i = Math.max(0,route.step-2);
  if (i >= path.nodes.length-1) return "Llegada al destino del escenario.";
  return `Avanza ${path.lengths[i]} metros hacia ${path.nodes[i+1]}.`;
}
