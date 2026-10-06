import { FaCheck, FaWhatsapp, FaStar } from "react-icons/fa";
import Link from "next/link";

export default function Planes() {
  const waNumber = "593962856919";
  const waMessage = encodeURIComponent(
    "¡Hola Gaia Danza Aérea! Me interesa inscribirme. ¿Me pueden ayudar con más información de los planes?",
  );
  const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

  const planes = [
    {
      id: 1,
      name: "Clase de Prueba",
      price: "$8",
      period: "/ única vez",
      description: "Ideal para vivir la experiencia y conocer nuestro espacio.",
      features: [
        "1 hora y media de duración",
        "Uso de equipos",
        "Asesoría personalizada",
      ],
      highlight: false,
    },
    {
      id: 2,
      name: "Plan Mensual",
      price: "$45",
      period: "/ mes",
      description: "Nuestro plan más popular para ver resultados reales.",
      features: [
        "2 clases por semana",
        "Recuperación de clases",
        "Acceso a talleres",
        "Seguimiento",
      ],
      highlight: true,
    },
    {
      id: 3,
      name: "Plan Intensivo",
      price: "$60",
      period: "/ mes",
      description: "Para quienes buscan un acondicionamiento completo.",
      features: [
        "3 clases por semana",
        "Flexibilidad de horarios",
        "Prioridad en eventos",
        "Seguimiento",
      ],
      highlight: false,
    },
  ];

  return (
    <section id="planes" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 font-serif mb-6">
            Planes
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a tu ritmo. Sin matrículas
            ocultas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {planes.map((plan) => (
            <div
              key={plan.id}
              className={`group relative flex flex-col p-8 rounded-3xl border-2 transition-all duration-300 hover:-translate-y-2 cursor-default
                ${
                  plan.highlight
                    ? "border-emerald-500 shadow-xl shadow-emerald-900/10 scale-100 md:scale-105 bg-emerald-700 text-white z-10"
                    : "border-transparent hover:border-emerald-200 shadow-sm hover:shadow-xl bg-gray-50 text-gray-900"
                }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white px-6 py-1.5 rounded-full text-sm font-bold uppercase shadow-lg flex items-center gap-2 animate-pulse">
                  <FaStar className="w-4 h-4" /> Recomendado
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p
                className={`mb-6 h-12 ${plan.highlight ? "text-emerald-100" : "text-gray-500"}`}
              >
                {plan.description}
              </p>

              <div className="mb-8">
                <span className="text-5xl font-extrabold tracking-tight">
                  {plan.price}
                </span>
                <span
                  className={`text-lg font-medium ml-2 ${plan.highlight ? "text-emerald-200" : "text-gray-500"}`}
                >
                  {plan.period}
                </span>
              </div>

              <ul className="mb-8 space-y-4 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div
                      className={`p-1 rounded-full ${plan.highlight ? "bg-emerald-600" : "bg-emerald-100"}`}
                    >
                      <FaCheck
                        className={`w-3 h-3 ${plan.highlight ? "text-white" : "text-emerald-600"}`}
                      />
                    </div>
                    <span
                      className={
                        plan.highlight ? "text-emerald-50" : "text-gray-700"
                      }
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex justify-center items-center gap-2 w-full py-4 rounded-xl font-bold transition-all duration-300 transform active:scale-95
                  ${
                    plan.highlight
                      ? "bg-white text-emerald-800 hover:bg-gray-100 hover:shadow-lg"
                      : "bg-emerald-100 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:shadow-lg"
                  }`}
              >
                <FaWhatsapp className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                Consultar Cupos
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
