"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

// El primer degradado coincide exactamente con la intensidad de tu imagen
const gradients = [
  "bg-gradient-to-br from-gaia-sky/40 via-slate-50 to-gaia-mint/30",
  "bg-gradient-to-bl from-slate-50 via-gaia-mint/30 to-gaia-ocean/20",
  "bg-gradient-to-tr from-gaia-leaf/20 via-slate-50 to-gaia-sky/30",
  "bg-gradient-to-tl from-gaia-mint/30 via-slate-50 to-gaia-sky/20",
];

export default function Hero() {
  const [currentGrad, setCurrentGrad] = useState(0);

  const waNumber = "593962856919";
  const waMessage = encodeURIComponent(
    "¡Hola Gaia Danza Aérea! Me interesa reservar una clase de prueba. ¿Qué disciplinas y horarios tienen disponibles?",
  );
  const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

  // Evolución súper gradual: cambia cada 8 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentGrad((prev) => (prev + 1) % gradients.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const section = document.getElementById("disciplinas");
    if (section) section.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-6 py-12 md:py-20 overflow-hidden text-center">
      {/* CAPA DE FONDO ANIMADA (Evolución ultra fluida) */}
      <div className="absolute inset-0 -z-10 bg-slate-50">
        {gradients.map((grad, index) => (
          <div
            key={index}
            // duration-[5000ms] crea un "fade" de 5 segundos que lo hace ver como una respiración
            className={`absolute inset-0 w-full h-full ${grad} transition-opacity duration-[5000ms] ease-in-out ${
              index === currentGrad ? "opacity-100" : "opacity-0"
            }`}
          ></div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center space-y-8 relative z-10 animate-fade-in-up">
        <span className="inline-block px-5 py-1.5 rounded-full bg-white/60 text-gaia-forest text-sm font-extrabold tracking-widest uppercase border border-gaia-mint/30 shadow-sm backdrop-blur-sm">
          Mente • Cuerpo • Espíritu
        </span>

        <h1 className="flex flex-col items-center justify-center">
          <span className="text-7xl md:text-8xl lg:text-[140px] font-black text-gaia-deep tracking-tight leading-none font-serif drop-shadow-sm">
            Gaia
          </span>
          <span className="text-2xl md:text-4xl lg:text-5xl tracking-[0.25em] md:tracking-[0.3em] font-light text-transparent bg-clip-text bg-gradient-to-r from-gaia-leaf to-gaia-ocean uppercase mt-2 md:mt-4">
            Danza Aérea
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium mt-4">
          Encuentra tu equilibrio volando. Acrobacia aérea y bienestar en Santo
          Domingo de los Tsáchilas, diseñado para que ganes fuerza, flexibilidad
          y confianza, <b>incluso si empiezas desde cero.</b>
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 w-full sm:w-auto">
          {/* Este botón sí va a WhatsApp porque es una acción concreta de "Agendar" */}
          <Link
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 px-8 py-4 bg-gaia-forest text-white rounded-full font-bold text-lg shadow-lg shadow-gaia-forest/30 hover:bg-gaia-deep hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <FaWhatsapp className="w-6 h-6 group-hover:scale-110 transition-transform" />
            Agendar Clase
          </Link>

          <a
            href="#disciplinas"
            onClick={handleScroll}
            className="flex items-center justify-center px-8 py-4 bg-white/80 backdrop-blur-sm border-2 border-gaia-mint text-gaia-forest rounded-full font-bold text-lg hover:bg-white hover:text-gaia-deep transition-all duration-300 cursor-pointer shadow-sm"
          >
            Explorar Disciplinas
          </a>
        </div>

        {/* Social Proof */}
        <div className="pt-10 flex items-center justify-center gap-4 text-gray-600">
          <div className="flex -space-x-4">
            <img
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
              alt="Alumna Gaia"
              className="w-12 h-12 rounded-full border-[3px] border-white object-cover shadow-sm hover:-translate-y-1 transition-transform duration-300 relative z-10"
            />
            <img
              src="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=150&q=80"
              alt="Alumna Gaia"
              className="w-12 h-12 rounded-full border-[3px] border-white object-cover shadow-sm hover:-translate-y-1 transition-transform duration-300 relative z-20"
            />
            <img
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80"
              alt="Alumna Gaia"
              className="w-12 h-12 rounded-full border-[3px] border-white object-cover shadow-sm hover:-translate-y-1 transition-transform duration-300 relative z-30"
            />
          </div>
          <p className="font-medium text-sm md:text-base">
            Únete a nuestra comunidad
          </p>
        </div>
      </div>
    </section>
  );
}
