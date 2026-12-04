import SubscribeForm from './SubscribeForm'
import { SAMPLE_ISSUE } from '../data'

export default function GuidelistBand() {
  return (
    <section id="guidelist" className="pg px-4 sm:px-6 pt-12 sm:pt-16 pb-8 sm:pb-12">
      <div className="max-w-[88rem] mx-auto rounded-3xl overflow-hidden relative bg-[#0b2f24] text-white rv">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center p-5 sm:p-8 md:p-14">
          <div>
            <p className="text-white/60 text-sm mb-2">The monthly Guidelist</p>
            <h2 className="text-4xl md:text-5xl font-medium leading-tight mb-5" style={{ letterSpacing: '-.03em' }}>
              Practical ideas for better store operations.
            </h2>
            <p className="text-white/70 text-base max-w-md mb-8">
              The free Guidelist brings retail store owners and chains in Nigeria one useful guide each month. Find clear steps to manage stock, understand sales and automate everyday work.
            </p>
            <SubscribeForm variant="band" />
          </div>
          <aside className="keep bg-white text-black rounded-2xl p-6 md:rotate-1 hover:rotate-0 transition-transform duration-300 border-t-8 border-[#f4b63f]" aria-label="Example of a Guidelist issue">
            <div className="flex justify-between items-baseline mb-2">
              <h3 className="text-xl font-medium">What you can explore</h3>
            </div>
            <ul className="list-none p-0 m-0">
              {SAMPLE_ISSUE.map((it) => (
                <li key={it.title} className="flex gap-3 py-3 border-t border-black/10">
                  <span className="shrink-0 w-6 h-6 rounded-md grid place-items-center text-sm font-semibold" style={{ background: it.bg }}>✓</span>
                  <div>
                    <b className="font-medium block">{it.title}</b>
                    <small className="text-black/60">{it.text}</small>
                  </div>
                </li>
              ))}
            </ul>
            <span className="inline-block mt-3 rounded-full px-3 py-1 text-sm text-black/60" style={{ background: 'rgba(0,0,0,.06)' }}>Example topics</span>
          </aside>
        </div>
      </div>
    </section>
  )
}
