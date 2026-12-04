import { STEPS } from '../data'

export default function Process() {
  return (
    <section id="process" className="pg px-4 sm:px-6 pb-16 sm:pb-20 md:pb-24">
      <div className="max-w-[88rem] mx-auto">
        <div className="mb-10 rv">
          <p className="text-black/60 text-sm mb-2">From first call to ongoing support</p>
          <h2 className="text-4xl md:text-5xl font-medium leading-tight" style={{ letterSpacing: '-.03em' }}>How we work</h2>
        </div>
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 list-none p-0 m-0">
          {STEPS.map((s) => (
            <li key={s.n} className="keep rounded-2xl p-6 rv" style={{ background: s.bg }}>
              <span className="text-sm font-medium">{s.n}</span>
              <h3 className="text-2xl font-medium mt-6 mb-2">{s.title}</h3>
              <p className="text-black/70 text-base m-0">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
