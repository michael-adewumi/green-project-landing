import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import Marquee from './Marquee'
import { HERO_MARQUEE } from '../data'

export default function Hero() {
  return (
    <header id="top" className="flex-1 px-6 pt-20 pb-6 flex items-end">
      <div className="relative w-full rounded-2xl overflow-hidden max-w-[88rem] mx-auto" style={{ height: 'calc(100vh - 96px)' }}>
        <div className="mesh" aria-hidden="true" style={{ '--base': '#e6f4e8' } as CSSProperties}>
          <i /><i /><i />
        </div>
        <div className="hero-in relative z-10 flex flex-col items-start justify-start h-full p-6 sm:p-12 pt-16 sm:pt-36">
          <h1 className="text-black text-5xl md:text-6xl font-medium leading-tight max-w-2xl mb-4 tight">
            Technology that<br />solves real<br />business problems.
          </h1>
          <p className="text-black/70 text-base md:text-lg max-w-md mb-8 leading-relaxed">
            Practical consulting, smarter systems and sustainable growth. We help businesses remove the friction that slows them down.
          </p>
          <a href="#guidelist" className="inline-flex items-center gap-3 bg-black text-white text-base md:text-lg font-medium pl-8 pr-2 py-2 rounded-full hover:bg-gray-800 transition-colors duration-200">
            Get the Guidelist
            <span className="arr bg-white rounded-full p-2"><ArrowRight className="w-5 h-5 text-black" /></span>
          </a>
          <div className="mt-12 sm:mt-24 w-full max-w-md overflow-hidden" aria-hidden="true">
            <Marquee items={HERO_MARQUEE} track="marquee-track" itemClass="mx-7 text-black/60" />
          </div>
        </div>
      </div>
    </header>
  )
}
