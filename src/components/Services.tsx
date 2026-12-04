import { SERVICES } from '../data'

export default function Services() {
  return (
    <section id="services" className="pg px-4 sm:px-6 py-16 sm:py-20 md:py-24">
      <div className="max-w-[88rem] mx-auto">
        <div className="max-w-2xl mb-8 sm:mb-12 rv">
          <p className="text-black/60 text-sm mb-2">The Green Project in practice</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium leading-tight mb-5 tight">Practical technology for your business</h2>
          <p className="text-black/70 text-base sm:text-lg leading-relaxed">Beyond the Guidelist, we help retail businesses in Nigeria improve their systems and make everyday work simpler.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((service, index) => (
            <article key={service.title} className="keep rounded-2xl p-6 sm:p-7 flex flex-col min-h-[220px] rv" style={{ background: service.base }}>
              <span className="text-sm font-medium mb-6">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="text-2xl font-medium leading-tight mb-3">{service.title}</h3>
              <p className="text-black/70 leading-relaxed m-0">{service.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
