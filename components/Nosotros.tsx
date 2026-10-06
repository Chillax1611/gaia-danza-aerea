import { FaFeatherAlt, FaUsers } from "react-icons/fa";

export default function Nosotros() {
  return (
    <section id="nosotros" className="py-24 bg-slate-50 px-6 overflow-hidden">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* TEXTO Y VALORES */}
        <div>
          <span className="text-gaia-forest font-bold tracking-widest uppercase text-sm mb-3 block">
            Nuestra Esencia
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gaia-deep font-serif mb-6 leading-tight">
            Mucho más que una academia de danza
          </h2>
          <p className="text-gray-600 leading-relaxed mb-10 text-lg">
            En Gaia Danza Aérea, creemos que el verdadero equilibrio se
            encuentra cuando te atreves a desafiar la gravedad. Nacimos en Santo
            Domingo de los Tsáchilas con la convicción de crear un espacio
            seguro donde cualquier persona, sin importar su edad o condición
            física, pueda descubrir su fuerza interior.
          </p>

          <div className="space-y-8">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-gaia-mint/20 flex items-center justify-center text-gaia-leaf shrink-0 mt-1">
                <FaFeatherAlt size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gaia-deep text-lg mb-1">
                  Libertad en Movimiento
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Diseñamos clases que te permiten soltar el estrés, superar tus
                  miedos y conectar contigo misma a través de la expresión
                  artística.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full bg-gaia-sky/20 flex items-center justify-center text-gaia-ocean shrink-0 mt-1">
                <FaUsers size={20} />
              </div>
              <div>
                <h3 className="font-bold text-gaia-deep text-lg mb-1">
                  Comunidad y Apoyo
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  No compites con nadie. Fomentamos un ambiente de sororidad y
                  compañerismo donde celebramos cada uno de tus logros.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* IMAGEN DE COMPOSICIÓN (Foto limpia) */}
        <div className="relative">
          {/* Cuadro decorativo de fondo */}
          <div className="absolute -inset-4 bg-gaia-leaf/10 rounded-[2rem] transform rotate-3 -z-10 transition-transform hover:rotate-6 duration-500"></div>

          <img
            src="https://i.pinimg.com/736x/89/85/fd/8985fde2e34d80e4d80a68e9bafa58af.jpg"
            alt="Alumna practicando en Gaia"
            className="rounded-[2rem] shadow-xl object-cover w-full h-[500px] border-4 border-white relative z-10"
          />
        </div>
      </div>
    </section>
  );
}
