import { CONTACT } from '../data'

export function Contact() {
  return (
    <section id="contact" className="pg px-6 pb-24">
      <div className="max-w-[88rem] mx-auto text-center rv">
        <h2 className="text-4xl md:text-6xl font-medium leading-tight max-w-3xl mx-auto mb-6 tight">Let’s solve what’s slowing your business down.</h2>
        <p className="text-black/60 text-base max-w-md mx-auto mb-8">Tell us the problem. You’ll walk away with a clear, affordable next step.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={`mailto:${CONTACT.email}`} className="bg-black text-white text-base font-medium px-8 py-3 rounded-full hover:bg-gray-800 transition-colors duration-200">Email us</a>
          <a href={`tel:${CONTACT.phone}`} className="ghostbtn bg-white text-black text-base font-medium px-8 py-3 rounded-full border border-black/10 hover:bg-gray-100 transition-colors duration-200">Call {CONTACT.phone}</a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="px-6 pb-10">
      <div className="max-w-[88rem] mx-auto border-t border-black/10 pt-8 flex flex-wrap justify-between gap-4 text-sm text-black/60">
        <span>© The Green Project · Technology consulting · Business systems · Practical growth</span>
        <span>{CONTACT.email} · Instagram {CONTACT.instagram} · Nigeria</span>
      </div>
    </footer>
  )
}
