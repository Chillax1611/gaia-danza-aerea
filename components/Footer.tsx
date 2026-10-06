import {
  FaInstagram,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaTiktok,
  FaFacebookF,
} from "react-icons/fa";
import { FaLocationArrow } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[#0F172A] text-slate-300 py-16 px-6 border-t border-slate-800"
    >
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        {/* COLUMNA 1: Marca y Redes */}
        <div className="md:col-span-4 flex flex-col justify-start items-start">
          {/* LOGO CORREGIDO: Contenedor blanco para mantener colores originales y legibilidad */}
          <div className="bg-white px-5 py-3 rounded-2xl mb-6 shadow-sm border border-slate-200/10">
            <img
              src="/logo.png"
              alt="Gaia Danza Aérea"
              className="h-12 w-auto object-contain"
            />
          </div>

          <p className="text-slate-400 text-sm leading-relaxed mb-6">
            Encuentra tu equilibrio volando. Academia de acrobacia aérea y
            bienestar en Santo Domingo, enfocada en la conexión de Mente, Cuerpo
            y Espíritu.
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
            >
              <FaTiktok size={16} />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-300 hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
            >
              <FaFacebookF size={16} />
            </a>
          </div>
        </div>

        {/* COLUMNA 2: Visítanos */}
        <div className="md:col-span-4 flex flex-col justify-start">
          <h4 className="text-white font-bold mb-6 text-lg">Visítanos</h4>
          <ul className="space-y-6 text-sm text-slate-400">
            <li className="flex items-start gap-3">
              <FaMapMarkerAlt
                className="text-emerald-500 mt-1 shrink-0"
                size={18}
              />
              <div>
                <p className="text-white font-semibold mb-1">
                  Power House Gym MEGA SUCURSAL
                </p>
                <p className="mb-1">Santo Domingo de los Tsáchilas, Ecuador.</p>
                <p className="text-slate-500 text-xs mb-2 leading-relaxed">
                  Av. Chone Km 2, frente a la entrada de la PUCE.
                  <br />
                  (Nuestras clases se imparten dentro de las instalaciones del
                  gimnasio).
                </p>
                <a
                  href="https://maps.app.goo.gl/yNEhEqKT6Jr8TMjT9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-500 hover:text-white transition-colors text-xs font-semibold mt-1"
                >
                  Abrir en Google Maps <FaLocationArrow size={10} />
                </a>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <FaWhatsapp className="text-emerald-500 shrink-0" size={18} />
              <span className="hover:text-white transition-colors cursor-pointer">
                +593 96 285 6919
              </span>
            </li>
          </ul>
        </div>

        {/* COLUMNA 3: Mapa Interactivo */}
        <div className="md:col-span-4 h-64 md:h-full min-h-[220px] rounded-xl overflow-hidden border border-slate-800 relative group">
          <div className="absolute inset-0 bg-transparent z-10 pointer-events-none group-hover:hidden"></div>
          <iframe
            src="https://maps.google.com/maps?q=Power+House+Gym+MEGA+SUCURSAL,+Santo+Domingo,+Ecuador&t=&z=16&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full object-cover transition-transform duration-500"
          ></iframe>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-[1200px] mx-auto mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
        <p>
          © {new Date().getFullYear()} Gaia Danza Aérea. Todos los derechos
          reservados.
        </p>
        <p>
          Diseñado con <span className="text-emerald-500">♥</span> en Ecuador
        </p>
      </div>
    </footer>
  );
}
