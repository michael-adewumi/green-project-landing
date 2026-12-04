import { ArrowRight } from 'lucide-react'
import team from '../assets/team.jpg'
import Marquee from './Marquee'
import { SYSTEMS_MARQUEE } from '../data'

export default function About() {
  return (
    <>
      <section id="about" className="pg px-4 sm:px-6 py-16 sm:py-20 md:py-24">
        <div className="max-w-[88rem] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 sm:mb-16 items-start rv">
            <div>
              <h2 className="text-black text-4xl md:text-5xl font-medium leading-tight mb-6 sm:mb-8" style={{ letterSpacing: '-.03em' }}>
                Meet The Green Project.
              </h2>
              <a href="#contact" className="inline-flex items-center gap-3 bg-black text-white text-base font-medium pl-7 pr-2 py-2 rounded-full hover:bg-gray-800 transition-colors duration-200">
                Talk to us
                <span className="arr bg-white rounded-full p-2"><ArrowRight className="w-5 h-5 text-black" /></span>
              </a>
            </div>
            <p className="text-black/70 text-xl sm:text-2xl md:text-3xl leading-relaxed">
              The Green Project helps store owners and business chains solve everyday problems with practical technology, from managing information to improving how work gets done.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <figure className="lg:col-span-2 relative rounded-2xl overflow-hidden min-h-80 m-0 rv" style={{ boxShadow: '0 18px 40px rgba(11,47,36,.18)' }}>
              <img src={team} alt="People collaborating around a laptop" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" style={{ objectPosition: '50% 38%', filter: 'saturate(1.08) contrast(1.04)' }} />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg,rgba(11,47,36,.28) 0%,rgba(11,47,36,0) 32%,rgba(11,47,36,.9) 100%)' }} />
              <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.18)' }} />
              <div className="relative p-7 min-h-80 flex flex-col justify-between">
                <span className="self-start rounded-full px-4 py-1.5 text-sm font-medium text-white" style={{ background: 'rgba(255,255,255,.18)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,.28)' }}>
                  Our approach
                </span>
                <figcaption>
                  <p className="text-white text-2xl font-medium leading-snug mb-2" style={{ letterSpacing: '-.02em' }}>Growth that lasts</p>
                  <p className="text-white/80 text-base max-w-sm m-0">Clear scopes, timelines and pricing, so businesses can grow together with confidence.</p>
                </figcaption>
              </div>
            </figure>
            <div className="rounded-2xl p-7 min-h-80 flex flex-col justify-between rv" style={{ background: '#0f3d2e' }}>
              <h3 className="text-white text-2xl font-medium">Always practical,<br />never complicated.</h3>
              <p className="text-white/70 text-base">Solutions that suit your size and budget, with no jargon and no over-engineering.</p>
            </div>
            <div className="rounded-2xl p-7 min-h-80 flex flex-col justify-between rv" style={{ background: '#23306b' }}>
              <h3 className="text-white text-2xl font-medium">Fully<br />supported</h3>
              <p className="text-white/70 text-base">We set it up, train your team, then measure results and keep improving.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="pg px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="max-w-[88rem] mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 sm:gap-8 items-center">
          <p className="text-black/70 text-base leading-relaxed">
            From spreadsheets to dashboards, we work with the systems your business already uses.
          </p>
          <div className="md:col-span-3 overflow-hidden" aria-hidden="true">
            <Marquee items={SYSTEMS_MARQUEE} track="backers-track" itemClass="mx-10 text-black/50" />
          </div>
        </div>
      </section>
    </>
  )
}
