export function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading text-xl text-accent mb-3">LA ZIESTA<span className="text-white">.</span></h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Marca venezolana que convierte los pijamas en un estilo de vida.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-secondary tracking-wider uppercase mb-3">Enlaces</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li><a href="/catalogo" className="hover:text-secondary transition-colors">Catálogo</a></li>
              <li><a href="/colecciones" className="hover:text-secondary transition-colors">Colecciones</a></li>
              <li><a href="/nosotros" className="hover:text-secondary transition-colors">Nosotros</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-secondary tracking-wider uppercase mb-3">Síguenos</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <a href="https://www.instagram.com/laziesta.ve/" target="_blank" rel="noopener noreferrer" className="hover:text-secondary transition-colors">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 text-center text-xs text-white/40">
          &copy; {new Date().getFullYear()} La Ziesta. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
