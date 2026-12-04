const QUESTIONS = [
  { question: 'What is the Guidelist?', answer: 'The Guidelist is a free monthly email from The Green Project with practical ideas to help retail store owners and business chains use technology and automation to improve everyday operations.' },
  { question: 'Who is the Guidelist for?', answer: 'It is for people running a retail store or managing a chain across multiple locations in Nigeria who want clear, useful ideas for their work.' },
  { question: 'What topics does the Guidelist cover?', answer: 'Topics can include tracking stock, understanding sales, choosing business tools and automating repetitive work. Each guide focuses on practical steps.' },
  { question: 'How often will I receive it, and can I unsubscribe?', answer: 'You will receive one guide a month. You can unsubscribe at any time.' },
  { question: 'Can The Green Project help with our business systems?', answer: 'Yes. We offer technology advisory, help choosing software, process automation, reporting and support. Contact us to discuss your needs.' },
]

export default function Faq() {
  return (
    <section id="faq" className="pg px-4 sm:px-6 pb-16 sm:pb-20 md:pb-24">
      <div className="max-w-[88rem] mx-auto grid md:grid-cols-2 gap-8 sm:gap-12">
        <div>
          <p className="text-black/60 text-sm mb-2">Good to know</p>
          <h2 className="text-4xl sm:text-5xl font-medium leading-tight tight">Questions about the Guidelist</h2>
        </div>
        <div className="border-t border-black/10">
          {QUESTIONS.map(({ question, answer }) => (
            <details key={question} className="faq-item border-b border-black/10">
              <summary className="cursor-pointer py-5 pr-8 text-lg font-medium">{question}</summary>
              <p className="text-black/70 leading-relaxed pb-5 m-0">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
