"use client";

import { useState, useEffect } from "react";
import { FaRegCalendarAlt } from "react-icons/fa";
import { supabase } from "../../lib/supabase";
import {
  FaTrash,
  FaPlus,
  FaLock,
  FaCalendarCheck,
  FaArrowLeft,
  FaBan,
  FaDumbbell,
} from "react-icons/fa";
import Link from "next/link";

interface Clase {
  id: number;
  disciplina: string;
  dia: string;
  hora_inicio: string;
  hora_fin: string;
  nivel: string;
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [errorLogin, setErrorLogin] = useState(false);

  const [clases, setClases] = useState<Clase[]>([]);
  const [loading, setLoading] = useState(false);

  const [tipoRegistro, setTipoRegistro] = useState<"clase" | "bloqueo">(
    "clase",
  );
  const [todoElDia, setTodoElDia] = useState(false);

  const [disciplina, setDisciplina] = useState("Telas Aéreas");
  const [motivoBloqueo, setMotivoBloqueo] = useState("Cerrado por feriado");
  const [dia, setDia] = useState("Lunes");
  const [horaInicio, setHoraInicio] = useState("09:00");
  const [horaFin, setHoraFin] = useState("10:30");
  const [nivel, setNivel] = useState("Principiante");

  const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "gaia2026";
  const diasSemana = [
    "Lunes",
    "Martes",
    "Miércoles",
    "Jueves",
    "Viernes",
    "Sábado",
  ];
  const disciplinasPredefinidas = [
    "Telas Aéreas",
    "Aro Aéreo (Lyra)",
    "Flexibilidad",
    "Gaia Kids & Teens",
    "Clase Particular",
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setErrorLogin(false);
      fetchClases();
    } else {
      setErrorLogin(true);
    }
  };

  const fetchClases = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("horarios")
      .select("*")
      .order("hora_inicio", { ascending: true });

    if (data) setClases(data);
    if (error) console.error("Error al cargar:", error.message);
    setLoading(false);
  };

  const handleTodoElDiaToggle = (checked: boolean) => {
    setTodoElDia(checked);
    if (checked) {
      setHoraInicio("09:00");
      setHoraFin("20:00"); // Cubre visualmente hasta el final de la fila de las 19:00
    } else {
      setHoraInicio("09:00");
      setHoraFin("10:30");
    }
  };

  const handleAddClase = async (e: React.FormEvent) => {
    e.preventDefault();

    // 1. Convertir horas a minutos para matemática exacta
    const newStart =
      parseInt(horaInicio.split(":")[0]) * 60 +
      parseInt(horaInicio.split(":")[1]);
    const newEnd =
      parseInt(horaFin.split(":")[0]) * 60 + parseInt(horaFin.split(":")[1]);

    if (newStart >= newEnd) {
      alert("La hora de fin debe ser posterior a la de inicio.");
      return;
    }

    // 2. Proteger la hora de almuerzo explícitamente si es una clase
    if (parseInt(horaInicio.split(":")[0]) === 13 && tipoRegistro === "clase") {
      alert(
        "El horario de 13:00 a 14:00 es exclusivo para el almuerzo. Elige otra hora.",
      );
      return;
    }

    // 3. MOTOR ANTICHOQUES (No permitir superposiciones)
    const superposiciones = clases.filter((c) => {
      if (c.dia !== dia) return false;
      const existingStart =
        parseInt(c.hora_inicio.split(":")[0]) * 60 +
        parseInt(c.hora_inicio.split(":")[1]);
      const existingEnd =
        parseInt(c.hora_fin.split(":")[0]) * 60 +
        parseInt(c.hora_fin.split(":")[1]);

      // La lógica central: Si el nuevo inicio es antes del fin existente Y el nuevo fin es después del inicio existente, CHOCAN.
      return newStart < existingEnd && newEnd > existingStart;
    });

    if (superposiciones.length > 0) {
      alert(
        `⚠️ IMPOSIBLE GUARDAR:\nYa tienes algo programado el ${dia} en ese rango de horas. Elimina el evento existente antes de agregar uno nuevo o bloquear el día.`,
      );
      return;
    }

    // Si pasó las validaciones, guardamos en Supabase
    const payload =
      tipoRegistro === "clase"
        ? {
            disciplina,
            dia,
            hora_inicio: horaInicio,
            hora_fin: horaFin,
            nivel,
            activo: true,
          }
        : {
            disciplina: "BLOQUEADO",
            dia,
            hora_inicio: horaInicio,
            hora_fin: horaFin,
            nivel: motivoBloqueo,
            activo: true,
          };

    const { error } = await supabase.from("horarios").insert([payload]);

    if (error) {
      alert("Error en base de datos: " + error.message);
    } else {
      if (!todoElDia) {
        setHoraInicio("09:00");
        setHoraFin("10:30");
      }
      fetchClases();
    }
  };

  const handleDeleteClase = async (id: number) => {
    if (!confirm("¿Eliminar este registro del calendario?")) return;
    const { error } = await supabase.from("horarios").delete().eq("id", id);
    if (!error) fetchClases();
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center px-6">
        <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full">
          <div className="text-center mb-6">
            <div className="inline-block p-4 bg-emerald-100 rounded-full text-emerald-600 mb-3">
              <FaLock className="w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold font-serif text-gray-900">
              Acceso a Gaia
            </h1>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <input
                type="password"
                placeholder="Contraseña de administrador"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                required
              />
              {errorLogin && (
                <p className="text-xs text-rose-500 mt-1 font-semibold">
                  Contraseña incorrecta.
                </p>
              )}
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-emerald-700 text-white rounded-xl font-bold hover:bg-emerald-800 transition-colors"
            >
              Ingresar al Panel
            </button>
          </form>
          <div className="mt-6 text-center">
            <Link
              href="/"
              className="text-xs text-gray-500 hover:text-emerald-700"
            >
              ← Volver al sitio web
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 gap-4">
          <div>
            <h1 className="text-2xl font-bold font-serif text-slate-900 flex items-center gap-3">
              <FaCalendarCheck className="text-emerald-600" /> Centro de Control
              Gaia
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              El sistema bloquea superposiciones automáticamente.
            </p>
          </div>
          <Link
            href="/"
            className="px-5 py-2.5 bg-slate-100 text-slate-700 rounded-xl text-sm font-bold hover:bg-slate-200 transition-colors flex items-center gap-2 border border-slate-200"
          >
            <FaArrowLeft /> Ver Sitio Público
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 sticky top-6">
              <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                <FaPlus className="text-emerald-600 text-sm" /> Registrar Nuevo
                Evento
              </h2>

              <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => setTipoRegistro("clase")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all ${tipoRegistro === "clase" ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                >
                  <FaDumbbell className="text-xs" /> Clase
                </button>
                <button
                  type="button"
                  onClick={() => setTipoRegistro("bloqueo")}
                  className={`flex-1 flex items-center justify-center gap-2 py-2 text-sm font-bold rounded-lg transition-all ${tipoRegistro === "bloqueo" ? "bg-white text-rose-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
                >
                  <FaBan className="text-xs" /> Bloqueo
                </button>
              </div>

              <form onSubmit={handleAddClase} className="space-y-5">
                {tipoRegistro === "clase" ? (
                  <>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                        Disciplina
                      </label>
                      <select
                        value={disciplina}
                        onChange={(e) => setDisciplina(e.target.value)}
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none bg-slate-50"
                      >
                        {disciplinasPredefinidas.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                        Etiqueta de Nivel
                      </label>
                      <input
                        type="text"
                        value={nivel}
                        onChange={(e) => setNivel(e.target.value)}
                        placeholder="Ej. Principiante, Todos..."
                        className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none bg-slate-50"
                        required
                      />
                    </div>
                  </>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                      Motivo del Bloqueo
                    </label>
                    <input
                      type="text"
                      value={motivoBloqueo}
                      onChange={(e) => setMotivoBloqueo(e.target.value)}
                      placeholder="Ej. Feriado, Mantenimiento..."
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-rose-500 outline-none bg-slate-50"
                      required
                    />
                  </div>
                )}

                <div className="pt-4 border-t border-slate-100">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                      Día de la Semana
                    </label>
                    <select
                      value={dia}
                      onChange={(e) => setDia(e.target.value)}
                      className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none bg-slate-50"
                    >
                      {diasSemana.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-4 flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-sm font-bold text-slate-700">
                      Bloquear Todo el Día
                    </span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        className="sr-only peer"
                        checked={todoElDia}
                        onChange={(e) =>
                          handleTodoElDiaToggle(e.target.checked)
                        }
                      />
                      <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                    </label>
                  </div>

                  {!todoElDia && (
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                          Hora Inicio
                        </label>
                        <input
                          type="time"
                          value={horaInicio}
                          onChange={(e) => setHoraInicio(e.target.value)}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 bg-slate-50"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                          Hora Fin
                        </label>
                        <input
                          type="time"
                          value={horaFin}
                          onChange={(e) => setHoraFin(e.target.value)}
                          className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 bg-slate-50"
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className={`w-full py-3.5 text-white rounded-xl font-bold text-sm transition-all shadow-md mt-2 ${tipoRegistro === "clase" ? "bg-emerald-600 hover:bg-emerald-700" : "bg-rose-600 hover:bg-rose-700"}`}
                >
                  {tipoRegistro === "clase"
                    ? "Agregar Clase a la Agenda"
                    : "Confirmar Bloqueo de Horario"}
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-8">
              Agenda y Bloqueos Programados
            </h2>

            {loading ? (
              <p className="text-center text-slate-400 py-10">
                Sincronizando...
              </p>
            ) : clases.length > 0 ? (
              <div className="space-y-10">
                {diasSemana.map((dia) => {
                  const clasesDelDia = clases.filter((c) => c.dia === dia);
                  if (clasesDelDia.length === 0) return null;

                  return (
                    <div key={dia}>
                      <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-3 mb-4">
                        {dia}
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {clasesDelDia.map((item) => {
                          const esBloqueo = item.disciplina === "BLOQUEADO";
                          return (
                            <div
                              key={item.id}
                              className={`flex flex-col justify-between p-4 rounded-xl border ${esBloqueo ? "bg-rose-50/50 border-rose-100" : "bg-slate-50 border-slate-100"}`}
                            >
                              <div className="flex justify-between items-start mb-3">
                                <div
                                  className={`font-extrabold text-sm flex items-center gap-2 ${esBloqueo ? "text-rose-700" : "text-slate-900"}`}
                                >
                                  {esBloqueo ? (
                                    <>
                                      <FaBan /> Horario Cerrado
                                    </>
                                  ) : (
                                    <>
                                      <FaDumbbell className="text-emerald-600" />{" "}
                                      {item.disciplina}
                                    </>
                                  )}
                                </div>
                                <button
                                  onClick={() => handleDeleteClase(item.id)}
                                  className={`p-2 rounded-lg ${esBloqueo ? "text-rose-400 hover:bg-rose-100" : "text-slate-400 hover:bg-rose-50"}`}
                                >
                                  <FaTrash className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="flex justify-between items-center text-xs">
                                <span
                                  className={`font-bold px-2.5 py-1 rounded-md ${esBloqueo ? "bg-rose-100 text-rose-800" : "bg-white border border-slate-200"}`}
                                >
                                  {item.hora_inicio.slice(0, 5)} -{" "}
                                  {item.hora_fin.slice(0, 5)}
                                </span>
                                <span
                                  className={`font-medium ${esBloqueo ? "text-rose-600" : "text-slate-500"}`}
                                >
                                  {item.nivel}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16 px-4 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
                <FaRegCalendarAlt className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600 font-medium mb-1">
                  Tu agenda está vacía
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
