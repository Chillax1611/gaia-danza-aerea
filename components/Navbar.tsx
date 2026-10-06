export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 bg-white z-50 shadow-sm transition-all">
      <div className="max-w-[1500px] mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        {/* LOGO */}
        <a href="#" className="flex items-center h-full py-1.5">
          <img
            src="/logo.png"
            alt="Gaia Danza Aérea"
            className="h-full w-auto object-contain hover:scale-105 transition-transform"
          />
        </a>

        {/* ENLACES (Tamaño aumentado a text-base) */}
        <div className="hidden md:flex items-center gap-1 font-medium text-base text-gray-600">
          <a
            href="#"
            className="px-5 py-2 hover:text-gaia-forest hover:bg-slate-50 rounded-full transition-colors"
          >
            Inicio
          </a>
          <a
            href="#nosotros"
            className="px-5 py-2 hover:text-gaia-forest hover:bg-slate-50 rounded-full transition-colors"
          >
            Nosotros
          </a>
          <a
            href="#disciplinas"
            className="px-5 py-2 hover:text-gaia-forest hover:bg-slate-50 rounded-full transition-colors"
          >
            Disciplinas
          </a>
          <a
            href="#planes"
            className="px-5 py-2 hover:text-gaia-forest hover:bg-slate-50 rounded-full transition-colors"
          >
            Planes
          </a>
          <a
            href="#horarios"
            className="px-5 py-2 hover:text-gaia-forest hover:bg-slate-50 rounded-full transition-colors"
          >
            Horarios
          </a>
          <a
            href="#footer"
            className="px-5 py-2 hover:text-gaia-forest hover:bg-slate-50 rounded-full transition-colors"
          >
            Contacto
          </a>
        </div>
      </div>
    </nav>
  );
}
