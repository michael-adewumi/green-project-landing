import { useState, type CSSProperties } from 'react'
import { SERVICES } from '../data'
import { ART } from '../art'

export default function Services() {
  const [i, setI] = useState(0)
  const s = SERVICES[i]
  const vars = { '--base': s.base, '--a': s.a, '--b': s.b, '--c': s.c } as CSSProperties

  return (
    <section id="services" className="pg px-6 py-24">
      <div className="max-w-[88rem] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="md:pr-12 md:pt-2 rv">
          <p className="text-black/60 text-sm mb-2">The Green Project in practice</p>
          <h2 className="text-5xl md:text-6xl font-medium leading-none mb-6 tight">What we do</h2>
          <p className="text-black/60 text-base leading-relaxed max-w-sm mb-8">
            We turn everyday business problems into practical tech solutions for small and mid-sized businesses at every stage of growth.
          </p>
          <div className="flex flex-wrap gap-2 max-w-md" role="tablist" aria-label="Services">
            {SERVICES.map((svc, idx) => (
              <button
                key={svc.title}
                type="button"
                role="tab"
                aria-selected={idx === i}
                onClick={() => setI(idx)}
                className={`svc rounded-full border border-black/15 bg-white px-5 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-gray-100${idx === i ? ' on' : ''}`}
              >
                {svc.title}
              </button>
            ))}
          </div>
        </div>

        <div id="card" className="relative rounded-3xl overflow-hidden min-h-[300px] md:min-h-[360px] rv">
          <div className="mesh" aria-hidden="true" style={vars}><i /><i /><i /></div>
          <div key={`art-${i}`} className="art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ART[i] }} />
          <div key={`panel-${i}`} id="panel" className="relative z-10 p-7 md:p-9 fade-in" role="tabpanel">
            <h3 className="text-3xl md:text-4xl font-medium leading-tight mb-4" style={{ letterSpacing: '-.03em' }}>{s.title}</h3>
            <p className="text-black/70 text-base max-w-sm mb-6">{s.text}</p>
            <a href="#contact" className="group inline-flex items-center gap-3 text-base font-medium">
              <span className="w-9 h-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center group-hover:bg-white transition-colors">
                <svg className="w-4 h-4 text-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </span>
              Know more
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
