pimport { Link } from 'react-router-dom'
import { useState } from 'react'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="font-heading text-2xl font-bold text-primary tracking-wide">
            LA ZIESTA<span className="text-accent">.</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link to="/catalogo" className="text-sm text-text hover:text-primary transition-colors">
              Catálogo
            </Link>
            <Link to="/colecciones" className="text-sm text-text hover:text-primary transition-colors">
              Colecciones
            </Link>
            <Link to="/nosotros" className="text-sm text-text hover:text-primary transition-colors">
              Nosotros
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 text-text-light hover:text-primary transition-colors cursor-pointer" aria-label="Buscar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
              </svg>
            </button>
            <button className="p-2 text-text-light hover:text-primary transition-colors relative cursor-pointer" aria-label="Carrito">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-text-light hover:text-primary transition-colors cursor-pointer"
              aria-label="Menú"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {isOpen ? <><path d="M18 6 6 18" /><path d="m6 6 12 12" /></> : <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>}
              </svg>
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-3">
            <Link to="/catalogo" className="block text-sm text-text hover:text-primary py-1" onClick={() => setIsOpen(false)}>Catálogo</Link>
            <Link to="/colecciones" className="block text-sm text-text hover:text-primary py-1" onClick={() => setIsOpen(false)}>Colecciones</Link>
            <Link to="/nosotros" className="block text-sm text-text hover:text-primary py-1" onClick={() => setIsOpen(false)}>Nosotros</Link>
          </div>
        )}
      </div>
    </nav>
  )
}
