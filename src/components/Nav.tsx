import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import logoLight from '../assets/logo-icon.png'
import logoDark from '../assets/logo-icon-dark.png'
import { openSubscribeModal, toggleTheme } from '../hooks'

const LINKS = [
  ['About', '#about'],
  ['Services', '#services'],
  ['How we work', '#process'],
  ['Guidelist', '#guidelist'],
  ['FAQs', '#faq'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <nav id="nav" className={`fixed top-0 left-0 right-0 z-50 px-6 pb-4 transition-all duration-300${scrolled ? ' sc' : ''}`} aria-label="Main">
      <div className="flex items-center justify-between max-w-[88rem] mx-auto">
        <a href="#top" aria-label="The Green Project home" className="logo block">
          <img className="lg-l h-10 w-auto" src={logoLight} alt="The Green Project" />
          <img className="lg-d h-10 w-auto" src={logoDark} alt="" aria-hidden="true" />
        </a>
        <div className="hidden lg:flex items-center gap-6">
          {LINKS.map(([label, href]) => (
            <a key={href} href={href} className="text-base text-gray-700 hover:text-black font-medium transition-colors duration-200">
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button id="theme" type="button" className="tbtn" aria-label="Switch between light and dark mode" onClick={toggleTheme}>
            <Moon className="moon w-5 h-5" />
            <Sun className="sun w-5 h-5" />
          </button>
          <button type="button" className="tbtn mobile-menu-toggle lg:hidden" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={mobileOpen} aria-controls="mobile-nav" onClick={() => setMobileOpen((open) => !open)}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <button type="button" onClick={openSubscribeModal} className="bg-black text-white text-sm sm:text-base font-medium px-3 sm:px-6 lg:px-7 py-3 rounded-full hover:bg-gray-800 transition-colors duration-200 whitespace-nowrap" aria-label="Get the Guidelist">
            <span className="sm:hidden">Get the guide</span><span className="hidden sm:inline">Get the Guidelist</span>
          </button>
        </div>
      </div>
      <div id="mobile-nav" className="mobile-nav-panel lg:hidden" aria-label="Mobile navigation" aria-hidden={!mobileOpen} style={{ display: mobileOpen ? 'flex' : 'none' }}>
        {LINKS.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setMobileOpen(false)} tabIndex={mobileOpen ? 0 : -1} className="mobile-nav-link">
            {label}
          </a>
        ))}
      </div>
    </nav>
  )
}
