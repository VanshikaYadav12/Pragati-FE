import FaqItem from './FaqItem'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const FAQS = [
  {
    question: 'What is the minimum order quantity for LED badges?',
    answer:
      'We specialize in handling bulk orders, with a minimum order quantity of 500 units.',
    defaultOpen: true,
  },
  {
    question: 'How long does a typical production run take?',
    answer:
      'Once your design is approved, prototyping takes 3–5 business days and bulk production is typically 10–14 business days, depending on quantity and finish.',
  },
  {
    question: 'Can I customize the LED color, badge shape and finish?',
    answer:
      'Yes. We support 32+ LED color shades, custom shapes (rectangle, oval, custom-cut), and finishes including matte, gloss, brushed metal and antique brass.',
  },
  {
    question: 'How long does the battery last on a single charge?',
    answer:
      'Our standard cell lasts up to 14 hours of continuous illumination, and charges fully in under 30 minutes over USB-C.',
  },
  {
    question: 'Do you offer worldwide shipping?',
    answer:
      'Absolutely. We ship via DHL Express to 80+ countries with full tracking, insurance, and customs paperwork handled on our end.',
  },
  {
    question: 'What happens if a badge stops working?',
    answer:
      'Every Pragati badge is backed by a lifetime warranty against electrical defects. Just reach out to support and we will repair or replace it free of charge.',
  },
] as const

export default function Faqs() {
  return (
    <section
      id="faqs"
      className="border-t border-brand-100/60 bg-cream-100/50 scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-5 lg:px-6">
        <Reveal>
          <SectionHeading
            align="center"
            title="Frequently Asked"
            italicWord="Questions"
            subtitle="Everything you need to know before lighting up your next event."
            className="mx-auto mb-10"
          />
        </Reveal>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, idx) => (
            <Reveal key={faq.question} delay={idx * 80}>
              <FaqItem {...faq} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 text-center text-sm text-ink-700/65">
            Still curious?{' '}
            <a
              href="#contact-us"
              className="font-semibold text-brand-700 underline-offset-4 hover:underline"
            >
              Talk to our team
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}
