import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import Marquee from './Marquee'
import { HERO_MARQUEE } from '../data'
import { openSubscribeModal } from '../hooks'

export default function Hero() {
  return (
    <header id="top" className="flex-1 min-h-[calc(100svh-5rem)] px-4 sm:px-6 pt-20 pb-4 sm:pb-6 flex items-end">
      <div className="relative w-full rounded-2xl overflow-hidden max-w-[88rem] mx-auto min-h-[calc(100svh-6rem)]">
        <div className="mesh" aria-hidden="true" style={{ '--base': '#e6f4e8' } as CSSProperties}>
          <i /><i /><i />
        </div>
        <div className="hero-in relative z-10 flex flex-col items-start justify-start min-h-[calc(100svh-6rem)] p-5 sm:p-12 pt-16 sm:pt-36">
          <h1 className="text-black text-4xl sm:text-5xl md:text-6xl font-medium leading-tight max-w-2xl mb-4 tight">
            Better ways to run<br />your stores start here.
          </h1>
          <p className="text-black/70 text-base md:text-lg max-w-md mb-6 sm:mb-8 leading-relaxed">
            Get practical technology and automation ideas for managing stock, understanding sales and making work easier for retail stores and chains in Nigeria.
          </p>
          <button type="button" onClick={openSubscribeModal} className="inline-flex items-center gap-3 bg-black text-white text-base md:text-lg font-medium pl-8 pr-2 py-2 rounded-full hover:bg-gray-800 transition-colors duration-200">
            Get the free Guidelist
            <span className="arr bg-white rounded-full p-2"><ArrowRight className="w-5 h-5 text-black" /></span>
          </button>
          <p className="text-black/70 text-sm mt-4">One useful guide a month. Unsubscribe any time.</p>
          <div className="mt-8 sm:mt-24 w-full max-w-md overflow-hidden" aria-hidden="true">
            <Marquee items={HERO_MARQUEE} track="marquee-track" itemClass="mx-7 text-black/60" />
          </div>
        </div>
      </div>
    </header>
  )
}
