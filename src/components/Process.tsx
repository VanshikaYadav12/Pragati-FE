import ProcessStep from './ProcessStep'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const STEPS = [
  {
    index: '01',
    title: 'Design Phase',
    description:
      'Bring your specs with high-fidelity mockups crafted to your brand identity.',
  },
  {
    index: '02',
    title: 'Prototyping',
    description:
      'We hand-assemble a finished prototype with optional approval cycles.',
  },
  {
    index: '03',
    title: 'Bulk Crafting',
    description:
      'Precision laser cutting, polishing, and assembly of your order.',
  },
  {
    index: '04',
    title: 'Illumination',
    description:
      'Final glow-test and assured express dispatch to your venue worldwide.',
  },
] as const

export default function Process() {
  return (
    <section id="process" className="bg-cream-100/60 border-y border-brand-100/60">
      <div className="mx-auto max-w-[1500px] px-4 py-20 sm:px-5 lg:px-6">
        <Reveal>
          <SectionHeading
            align="center"
            title="Path to"
            italicWord="Illumination"
            subtitle="Our seamless process from concept to glowing reality."
            className="mx-auto mb-14"
          />
        </Reveal>

        <div className="relative grid gap-10 md:grid-cols-4">
          {/* Animated connector that draws in once on scroll */}
          <Reveal className="pointer-events-none absolute top-7 left-0 right-0 hidden h-px md:block">
            <div className="mx-auto h-px w-3/4 origin-left animate-draw bg-gradient-to-r from-transparent via-brand-300 to-transparent" />
          </Reveal>
          {STEPS.map((s, idx) => (
            <Reveal key={s.index} delay={idx * 150}>
              <ProcessStep {...s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
