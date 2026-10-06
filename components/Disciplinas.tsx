import { FaLeaf, FaRegCircle, FaHeart, FaChild } from "react-icons/fa";

export default function Disciplinas() {
  const disciplinas = [
    {
      titulo: "Telas Aéreas",
      desc: "Desarrolla fuerza y gracia suspendida en el aire. Aprende amarres, caídas y figuras fluidas. Ideal para empezar tu camino desde cero.",
      icon: <FaLeaf className="w-5 h-5" />,
      colorTheme: "text-gaia-leaf",
      bgTheme: "bg-gaia-leaf/15",
    },
    {
      titulo: "Aro Aéreo (Lyra)",
      desc: "Combina contorsión y giros en un aro de acero suspendido. Mejora tu equilibrio, control corporal y flexibilidad de forma artística.",
      icon: <FaRegCircle className="w-5 h-5" />,
      colorTheme: "text-gaia-ocean",
      bgTheme: "bg-gaia-ocean/15",
    },
    {
      titulo: "Flexibilidad",
      desc: "Prepara tu cuerpo para el vuelo. Clases enfocadas en ganar rango de movimiento, fuerza en el core y prevención de lesiones.",
      icon: <FaHeart className="w-5 h-5" />,
      colorTheme: "text-rose-500",
      bgTheme: "bg-rose-100",
    },
    {
      titulo: "Gaia Kids & Teens",
      desc: "Acrobacia adaptada para niños y adolescentes. Un espacio seguro para desarrollar motricidad, confianza y trabajo en equipo.",
      icon: <FaChild className="w-5 h-5" />,
      colorTheme: "text-amber-500",
      bgTheme: "bg-amber-100",
    },
  ];

  return (
    <section id="disciplinas" className="py-20 bg-white px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gaia-deep font-serif mb-4">
            Nuestras Disciplinas
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Programas diseñados bajo la filosofía de "Mente, Cuerpo y Espíritu".
            No necesitas experiencia previa ni fuerza extraordinaria para
            comenzar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {disciplinas.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col justify-between group"
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center mb-6 ${item.bgTheme} ${item.colorTheme}`}
                >
                  {item.icon}
                </div>
                {/* El título se mantiene corporativo para no perder elegancia */}
                <h3 className="text-2xl font-bold text-gaia-deep mb-3">
                  {item.titulo}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {item.desc}
                </p>
              </div>
              <a
                href="#horarios"
                className={`font-bold inline-flex items-center gap-2 ${item.colorTheme} group-hover:translate-x-1 transition-transform`}
              >
                Ver horarios y niveles <span aria-hidden="true">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
