import {
  esc,
  btn,
  go,
  panel,
  note,
  check,
  missionLabels,
  controls,
} from "./ui.js";
import {manual} from "./manual.js";
import { map } from "./map.js";
export function brigadeView(view, s) {
  const current = s.missions.find(
      (m) => m.id === (s.selectedMission || "R-014"),
    ),
    p = current ? s.people.find((p) => p.id === current.personId) : s.people[0];
  switch (view) {
    case "misiones":
      return {
        title: "Misiones de rescate",
        hu: "HU-34 HU-37",
        body: `<p>${s.sos.filter((r) => r.status !== "rescued").length} misiones activas · ${s.alert.event}</p>${[...s.sos].sort((a,b)=>Number(s.people.find(p=>p.id===b.personId).priority)-Number(s.people.find(p=>p.id===a.personId).priority))
          .map((r, index) => {
            const m = s.missions.find((x) => x.requestId === r.id),
              p = s.people.find((x) => x.id === r.personId),
              floor = p.floor === 0 ? "Planta baja" : `Piso ${p.floor}`;
            if (index === 0)
              return panel(
                `${r.id} · ${m ? (m.status === "assigned" ? "Asignada a ti" : missionLabels[m.status]) : "Pendiente"}`,
                `<p>${esc(p.name)} · ${esc(p.needs.join(" · "))}${p.priority ? " · Prioridad: 120 s sin movimiento o señal de prueba" : ""}<br>Edificio ${p.building} · ${floor} · ${esc(p.location)}<br>Comunicación: ${esc(p.channel)}.</p>${m ? btn("openMission", m.status === "assigned" ? `Aceptar misión ${r.id}` : `Ver misión ${r.id}`, { payload: { id: r.id }, hu: "HU-37" }) : btn("queueMission", `Aceptar misión ${r.id}`, { payload: { id: r.id }, hu: "HU-37" })}`,
              );
            return btn(
              "queueMission",
              `<span class="request-title">${esc(r.id)} · ${m ? missionLabels[m.status] : "Pendiente"}</span><span class="request-meta">${esc(p.needs[0] || p.name)} · Edificio ${p.building} · ${floor}${p.location && p.location !== "Sector de muestra" ? ` · ${esc(p.location)}` : ""}<br>Comunicación: ${esc(p.channel)}</span>`,
              {
                kind: "outline request-card",
                hu: "HU-37",
                payload: { id: r.id },
                disabled: r.status === "failed" || r.status === "rescued",
              },
            );
          })
          .join(
            "",
          )}${go("mapa-brigada", "Mapa operativo y sectores")}${go("masivo", "Selección de rescate múltiple")}${go("sector", "Sector / Piso despejado")}`,
      };
    case "mision":
      return {
        title: `Rescate ${current?.id || "R-014"}`,
        hu: "HU-36 HU-37",
        body: current
          ? `${panel(`${p.name} · ${current.id}`, `<p class="need-stripe"><strong>${esc(p.needs.join(" · ") || "Necesidades sin registrar")}</strong> · ${esc(p.channel)}</p><p>Ubicación: Edificio ${p.building}, Piso ${p.floor}, ${esc(p.location)}<br>Destino: ${esc(s.route.destination)}, punto de encuentro.</p>${p.needCard ? `<p><strong>Necesidad comunicada:</strong> ${esc(p.needCard)}</p>` : ""}${current.status === "completed" ? '<p class="safe-text">Rescate registrado</p>' : ""}`)}${panel("Comunicación accesible", `<p>${esc(p.channel)}. ${p.id==="P1" ? "Evitar destellos por sensibilidad visual secundaria." : ""}</p><p>Pregunta qué canal prefiere la persona. Acuerda con ella si resulta útil el texto, la lectura en voz alta u otro apoyo. <a href="https://www.ada.gov/resources/effective-communication/" target="_blank" rel="noopener">Fuente: guía de comunicación efectiva del Departamento de Justicia de EE. UU.</a></p>`, "info")}${panel("PPE · Acceso autorizado", `<p>Silla manual · Sin escaleras · Paso ≥ 90 cm<br>Requiere asistencia de movilidad. Datos privados de demostración.</p>`)}${go("protocolo", "Consultar protocolo autorizado")}${btn("rescueDialog", "Marcar como Rescatado", { hu: "HU-37", payload: { ids: [current.id] }, disabled: current.status === "completed" })}${go("chat", "Abrir canal Push-To-Talk")}`
          : panel(
              "Sin misión asignada",
              `<p>Selecciona una misión para consultar sus necesidades y registrar el rescate.</p>${go("misiones", "Volver a misiones")}`,
            ),
      };
    case "observaciones":
      return {
        title: "Observaciones de brigada",
        body: `${panel("Registro de campo", "<p>Registra incidentes, bloqueos o necesidades detectadas en el sector norte durante la evacuación.</p>")}${go("chat", "Abrir canal Push-To-Talk")}${go("misiones", "Volver a misiones")}`,
      };

    case "protocolo":
      return {
        title: "Manual de transferencia",
        hu: "HU-43",
        body: `${manual(p)}${btn("offlineManual","Guardar manual para consulta sin conexión",{kind:"outline"})}${go("mision", "Volver a la misión")}`,
      };
    case "masivo":
      return {
        title: "Selección de rescate múltiple",
        hu: "HU-37",
        body: `<p>Selecciona las misiones cuya llegada a zona segura vas a confirmar.</p><form id="mass-rescue" class="stack">${
          s.missions
            .filter((m) => m.status !== "completed")
            .map((m) =>
              check(
                m.id,
                `${s.people.find((p) => p.id === m.personId).name} · ${m.id}`,
              ),
            )
            .join("") ||
          "<p>No hay misiones activas. Acepta una solicitud desde Misiones.</p>"
        }<button class="btn" type="submit" ${!s.missions.some((m) => m.status !== "completed") ? "disabled" : ""}>Revisar rescates seleccionados</button></form>${go("misiones", "Cancelar selección")}`,
      };
    case "sector":
      return {
        title: "Sector / Piso despejado",
        hu: "HU-47",
        body: `${panel("¿Sector totalmente evacuado?", `<p>Confirma únicamente después de verificar el sector. El deslizador evita una marcación accidental.</p><form id="clear-sector" class="stack"><label class="field" for="clear-sector-name">Sector<select id="clear-sector-name" name="sector">${s.sectors.map((x) => `<option>${x.name}</option>`).join("")}</select></label><label class="field" for="clear-slider">Desliza para confirmar despeje<input id="clear-slider" name="slider" type="range" min="0" max="100" step="10" value="0" aria-valuetext="0 %, pendiente de confirmación"></label><output id="slider-value" for="clear-slider">0 % · Usa también las flechas o Fin del teclado.</output>${check("verified", "He verificado que no quedan personas pendientes")}<button class="btn success" type="submit">Confirmar despeje del sector</button></form><p>Se verifica el censo antes del despeje. Las personas pendientes deben completar su evacuación.</p>`)}${s.sectors.map((x) => `<p class="${x.cleared ? "safe-text" : "muted"}"><strong>${x.name}: ${x.cleared ? "Sector despejado" : "Pendiente"}</strong></p>`).join("")}${controls("sector-llegadas",s.sectors.map(x=>btn("sectorArrivalDialog","Revisar llegadas · "+x.name,{kind:"outline",payload:{sector:x.name}})).join(""))}${go("misiones", "Cancelar")}`,
      };
    case "mapa-brigada":
      return {
        title: "Mapa operativo de brigada",
        hu: "HU-32 HU-44",
        body: `${map(s)}${panel("Localización prioritaria", `<p>${esc(s.people[0].name)} · Edificio ${esc(s.people[0].building)} · Piso ${s.people[0].floor} · ${esc(s.people[0].location)}<br>Auditiva + motora · ${s.people[0].priority ? "120 s sin movimiento · Señal pendiente" : "Solicitud SOS"}</p>`)}${go("mision", "Consultar necesidad de la persona")}${controls("brigade-priority-controls", btn("watch", "Probar inactividad durante 120 s", {kind:"outline",payload:{type:"inactividad"}}) + btn("watch","Probar pérdida de señal durante 120 s",{kind:"outline",payload:{type:"señal"}}))}`,
      };
    default:
      return null;
  }
}
