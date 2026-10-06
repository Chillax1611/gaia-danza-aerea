import { FaWhatsapp, FaRegCalendarAlt, FaPlus, FaBan } from "react-icons/fa";
import { supabase } from "../lib/supabase";

export const dynamic = "force-dynamic";

// DICCIONARIO MIXTO: Colores corporativos (Gaia) + Colores representativos de acento
const colorMap: Record<
  string,
  {
    bg: string;
    border: string;
    textTitle: string;
    textTime: string;
    hoverBg: string;
  }
> = {
  "Telas Aéreas": {
    bg: "bg-gaia-leaf/10",
    border: "border-gaia-leaf",
    textTitle: "text-gaia-deep",
    textTime: "text-gaia-forest",
    hoverBg: "hover:bg-gaia-leaf/20",
  },
  "Aro Aéreo (Lyra)": {
    bg: "bg-gaia-ocean/10",
    border: "border-gaia-ocean",
    textTitle: "text-gaia-deep",
    textTime: "text-gaia-ocean",
    hoverBg: "hover:bg-gaia-ocean/20",
  },
  Flexibilidad: {
    bg: "bg-rose-50",
    border: "border-rose-400",
    textTitle: "text-rose-900",
    textTime: "text-rose-600",
    hoverBg: "hover:bg-rose-100",
  },
  "Gaia Kids & Teens": {
    bg: "bg-amber-50",
    border: "border-amber-400",
    textTitle: "text-amber-900",
    textTime: "text-amber-700",
    hoverBg: "hover:bg-amber-100",
  },
  "Clase Particular": {
    bg: "bg-indigo-50",
    border: "border-indigo-400",
    textTitle: "text-indigo-900",
    textTime: "text-indigo-600",
    hoverBg: "hover:bg-indigo-100",
  },
};

const defaultColor = {
  bg: "bg-slate-50",
  border: "border-slate-400",
  textTitle: "text-slate-800",
  textTime: "text-slate-600",
  hoverBg: "hover:bg-slate-100",
};

export default async function Horarios() {
  const waNumber = "593962856919";

  const { data: clasesDb } = await supabase
    .from("horarios")
    .select("*")
    .eq("activo", true);

  const diasSemana = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
  ];
  const horas = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];

  return (
    <section id="horarios" className="py-16 px-6 bg-white relative">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center p-2.5 bg-gaia-mint/20 rounded-full mb-3 text-gaia-forest">
            <FaRegCalendarAlt className="w-5 h-5" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gaia-deep font-serif mb-3">
            Calendario de Reservas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explora nuestra agenda. Si ves un espacio libre, haz clic para
            reservar tu clase en ese horario.
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[800px] border-collapse relative">
              <thead>
                <tr>
                  <th className="sticky left-0 z-40 bg-gray-50 border-b border-r border-gray-200 p-3 w-20 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.1)]">
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                      Hora
                    </span>
                  </th>
                  {diasSemana.map((dia) => (
                    <th
                      key={dia}
                      className="bg-gray-50 border-b border-r last:border-r-0 border-gray-200 py-3 text-center font-bold text-gray-800 uppercase tracking-wide text-xs w-[15%]"
                    >
                      {dia}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {horas.map((hora) => {
                  const horaLabel = `${hora.toString().padStart(2, "0")}:00`;
                  const esAlmuerzo = hora === 13;
                  const hourStartTotal = hora * 60;
                  const hourEndTotal = (hora + 1) * 60;

                  return (
                    <tr key={hora} className="group/row">
                      <td className="sticky left-0 z-30 bg-white group-hover/row:bg-gray-50 border-b border-r border-gray-200 p-2 text-center font-bold text-gray-400 text-xs shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)] transition-colors h-20">
                        {horaLabel}
                      </td>

                      {esAlmuerzo
                        ? /* SOLUCIÓN APLICADA: Columnas individuales para el almuerzo */
                          diasSemana.map((dia) => (
                            <td
                              key={`${dia}-almuerzo`}
                              className="border-b border-r last:border-r-0 border-gray-100 bg-slate-50/80 h-20 p-0 relative pointer-events-none"
                            >
                              <div className="flex h-full w-full items-center justify-center">
                                <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest select-none opacity-70">
                                  Descanso
                                </span>
                              </div>
                            </td>
                          ))
                        : diasSemana.map((dia) => {
                            const clasesEnEsteSlot =
                              clasesDb?.filter((c) => {
                                const sH = parseInt(
                                  c.hora_inicio.split(":")[0],
                                );
                                return c.dia === dia && sH === hora;
                              }) || [];

                            const claseBloqueaInicio = clasesDb?.find((c) => {
                              if (c.dia !== dia) return false;
                              const sH = parseInt(c.hora_inicio.split(":")[0]);
                              const sM = parseInt(c.hora_inicio.split(":")[1]);
                              const eH = parseInt(c.hora_fin.split(":")[0]);
                              const eM = parseInt(c.hora_fin.split(":")[1]);
                              return (
                                sH * 60 + sM <= hourStartTotal &&
                                eH * 60 + eM > hourStartTotal
                              );
                            });

                            const isCellFullyBlocked = clasesDb?.some((c) => {
                              if (c.dia !== dia) return false;
                              const sH = parseInt(c.hora_inicio.split(":")[0]);
                              const sM = parseInt(c.hora_inicio.split(":")[1]);
                              const eH = parseInt(c.hora_fin.split(":")[0]);
                              const eM = parseInt(c.hora_fin.split(":")[1]);
                              return (
                                sH * 60 + sM <= hourStartTotal &&
                                eH * 60 + eM >= hourEndTotal
                              );
                            });

                            let horaDisponible = horaLabel;
                            if (claseBloqueaInicio && !isCellFullyBlocked) {
                              horaDisponible =
                                claseBloqueaInicio.hora_fin.slice(0, 5);
                            }

                            return (
                              <td
                                key={`${dia}-${hora}`}
                                className="border-b border-r last:border-r-0 border-gray-100 bg-white relative group/cell h-20 p-0 align-top hover:bg-gray-50/50"
                              >
                                {clasesEnEsteSlot.map((clase) => {
                                  const sH = parseInt(
                                    clase.hora_inicio.split(":")[0],
                                  );
                                  const sM = parseInt(
                                    clase.hora_inicio.split(":")[1],
                                  );
                                  const eH = parseInt(
                                    clase.hora_fin.split(":")[0],
                                  );
                                  const eM = parseInt(
                                    clase.hora_fin.split(":")[1],
                                  );

                                  const topRem = (sM / 60) * 5;
                                  const heightRem =
                                    ((eH * 60 + eM - (sH * 60 + sM)) / 60) * 5;

                                  const esBloqueo =
                                    clase.disciplina === "BLOQUEADO";
                                  const theme =
                                    colorMap[clase.disciplina] || defaultColor;

                                  if (esBloqueo) {
                                    return (
                                      <div
                                        key={clase.id}
                                        style={{
                                          top: `${topRem}rem`,
                                          height: `calc(${heightRem}rem - 4px)`,
                                        }}
                                        className="absolute left-1 right-1 z-20 flex flex-col items-center justify-center bg-slate-100 border border-slate-300 rounded-lg p-2 overflow-hidden shadow-sm opacity-95 cursor-not-allowed"
                                      >
                                        <FaBan className="text-slate-400 text-2xl mb-1" />
                                        <div className="font-extrabold text-slate-500 uppercase tracking-widest text-[11px] text-center mb-0.5">
                                          Cerrado
                                        </div>
                                        <div className="text-[10px] text-slate-400 font-semibold text-center truncate w-full">
                                          {clase.nivel}
                                        </div>
                                      </div>
                                    );
                                  }

                                  const msjClase = encodeURIComponent(
                                    `¡Hola! Vi que tienen ${clase.disciplina} el día ${clase.dia} a las ${clase.hora_inicio.slice(0, 5)}. ¿Tienen disponibilidad para unirme?`,
                                  );
                                  return (
                                    <a
                                      key={clase.id}
                                      href={`https://wa.me/${waNumber}?text=${msjClase}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      title={`Consultar por ${clase.disciplina}`}
                                      style={{
                                        top: `${topRem}rem`,
                                        height: `calc(${heightRem}rem - 4px)`,
                                      }}
                                      className={`absolute left-1 right-1 z-20 block ${theme.bg} border-l-[3px] ${theme.border} rounded-r-lg p-2 flex flex-col justify-between overflow-hidden ${theme.hoverBg} hover:shadow-md transition-all cursor-pointer shadow-sm border-t border-r border-b border-gray-100/50`}
                                    >
                                      <div>
                                        <div
                                          className={`font-extrabold ${theme.textTitle} leading-tight text-xs mb-0.5`}
                                        >
                                          {clase.disciplina}
                                        </div>
                                        <div
                                          className={`text-[10px] ${theme.textTime} font-semibold`}
                                        >
                                          {clase.hora_inicio.slice(0, 5)} -{" "}
                                          {clase.hora_fin.slice(0, 5)}
                                        </div>
                                      </div>
                                      <div className="mt-1">
                                        <span className="text-[8px] uppercase font-bold text-gray-500 bg-white/70 px-1.5 py-0.5 rounded truncate">
                                          {clase.nivel}
                                        </span>
                                      </div>
                                    </a>
                                  );
                                })}

                                {!isCellFullyBlocked && (
                                  <a
                                    href={`https://wa.me/${waNumber}?text=${encodeURIComponent(`¡Hola! Vi disponibilidad el día ${dia} a partir de las${horaDisponible}. Me gustaría agendar una clase.`)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="absolute inset-1 flex items-center justify-center border border-dashed border-transparent group-hover/cell:border-gaia-mint group-hover/cell:bg-gaia-mint/10 rounded-lg transition-all cursor-pointer opacity-0 group-hover/cell:opacity-100 z-10"
                                  >
                                    <FaPlus className="text-gaia-leaf text-lg transform scale-90 group-hover/cell:scale-110 transition-transform" />
                                  </a>
                                )}
                              </td>
                            );
                          })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* LEYENDA PERFECTAMENTE CENTRADA */}
        <div className="mt-8 flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-[11px] text-gray-600 font-bold uppercase tracking-wider">
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 bg-gaia-leaf/10 border-l-[3px] border-gaia-leaf rounded-r-sm"></div>
            <span>Telas Aéreas</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 bg-gaia-ocean/10 border-l-[3px] border-gaia-ocean rounded-r-sm"></div>
            <span>Aro Aéreo</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 bg-rose-50 border-l-[3px] border-rose-400 rounded-r-sm"></div>
            <span>Flexibilidad</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 bg-amber-50 border-l-[3px] border-amber-400 rounded-r-sm"></div>
            <span>Kids & Teens</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 bg-slate-100 border border-slate-300 rounded-sm"></div>
            <span>Cerrado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3.5 h-3.5 border border-dashed border-gaia-mint rounded-sm flex items-center justify-center text-gaia-leaf text-[9px]">
              +
            </div>
            <span>Espacio Libre</span>
          </div>
        </div>
      </div>
    </section>
  );
}
