export function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <span className="text-accent text-sm tracking-[4px] uppercase font-medium">Nosotros</span>
        <h1 className="font-heading text-3xl sm:text-4xl font-bold text-primary mt-2">La Ziesta</h1>
      </div>

      <div className="prose prose-sm max-w-none text-text-light space-y-4">
        <p className="text-base leading-relaxed">
          <strong className="text-primary">La Ziesta</strong> es una marca venezolana que nace con la misión de
          convertir los pijamas en un estilo de vida. Creemos que mereces sentirte cómoda y elegante
          incluso en los momentos de descanso.
        </p>
        <p className="text-base leading-relaxed">
          Cada prenda está diseñada pensando en la mujer venezolana: su calidez, su fuerza y su
          estilo inconfundible. Utilizamos materiales de alta calidad que garantizan confort y
          durabilidad.
        </p>
        <p className="text-base leading-relaxed">
          Síguenos en <a href="https://www.instagram.com/laziesta.ve/" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">@laziesta.ve</a> para conocer nuestras
          últimas colecciones y promociones.
        </p>
      </div>
    </div>
  )
}
