import { motion } from 'framer-motion'

export function HomePage() {
  return (
    <div>
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-[#2D2D4E] to-primary" />
        <div className="relative z-10 text-center px-4 max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-secondary text-sm tracking-[4px] uppercase font-medium"
          >
            Marca venezolana
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-white mt-4 leading-tight"
          >
            Pijamas como
            <br />
            <span className="text-accent">estilo de vida</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-white/60 mt-4 text-sm sm:text-base max-w-md mx-auto"
          >
            Descubre nuestra colección de pijamas diseñados para que cada noche sea especial.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-8"
          >
            <a
              href="/catalogo"
              className="inline-flex items-center gap-2 bg-accent text-primary px-8 py-3 rounded-lg font-medium text-sm hover:bg-accent/90 transition-colors"
            >
              Ver colección
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <span className="text-accent text-sm tracking-[4px] uppercase font-medium">Colecciones</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mt-2">Descubre nuestros diseños</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Noche de Verano', 'Clásica', 'Edición Limitada'].map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative aspect-[4/5] rounded-xl overflow-hidden bg-bg border border-border"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent z-10" />
              <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
                <h3 className="font-heading text-xl text-white font-bold">{name}</h3>
                <p className="text-white/60 text-sm mt-1">Ver colección →</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}
