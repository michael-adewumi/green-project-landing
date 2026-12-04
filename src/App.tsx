import { useEffect, useState } from 'react'
import { useReveal } from './hooks'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import GuidelistBand from './components/GuidelistBand'
import { Contact, Footer } from './components/Contact'
import SubscribeModal from './components/SubscribeModal'
import Faq from './components/Faq'

/** Shown when someone lands back on the site from the Brevo confirmation email (?confirmed=1). */
function ConfirmedBanner() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const p = new URLSearchParams(window.location.search)
    if (p.get('confirmed') !== '1') return
    setShow(true)
    window.history.replaceState({}, '', window.location.pathname + window.location.hash)
    const t = window.setTimeout(() => setShow(false), 9000)
    return () => window.clearTimeout(t)
  }, [])
  if (!show) return null
  return (
    <div role="status" className="fixed left-1/2 top-24 z-[60] -translate-x-1/2 rounded-full bg-[#0b2f24] px-6 py-3 text-white shadow-2xl">
      You’re confirmed. Welcome to the Guidelist.
    </div>
  )
}

export default function App() {
  useReveal()
  return (
    <div className="flex min-h-screen flex-col pg">
      <ConfirmedBanner />
      <div className="min-h-[100svh] flex flex-col">
        <Nav />
        <Hero />
      </div>
      <main>
        <GuidelistBand />
        <About />
        <Services />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <SubscribeModal />
    </div>
  )
}
