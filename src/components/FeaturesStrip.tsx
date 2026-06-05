import FeatureItem from './FeatureItem'
import Reveal from './ui/Reveal'
import type { IconName } from './ui/Icon'

type Feature = { icon: IconName; title: string; description: string }

const FEATURES: readonly Feature[] = [
  {
    icon: 'shield',
    title: 'Premium Quality',
    description:
      'Military-grade brass and acrylic construction. 100% scratch-resistant finish.',
  },
  {
    icon: 'bolt',
    title: 'Fast Delivery',
    description:
      'Quick turnaround with premium quality assurance.',
  },
  {
    icon: 'palette',
    title: 'Custom Product Specialist',
    description:
      'Personalized products designed to match your vision.',
  },
  {
    icon: 'headset',
    title: 'Lifetime Support',
    description:
      'Dedicated account management and lifetime warranty across our network.',
  },
]

export default function FeaturesStrip() {
  return (
    <section id="features" className="border-y border-brand-100/60 bg-cream-50">
      <div className="mx-auto grid max-w-[1500px] gap-10 px-4 py-12 sm:grid-cols-2 sm:px-5 lg:grid-cols-4 lg:px-6">
        {FEATURES.map((f, idx) => (
          <Reveal key={f.title} delay={idx * 120}>
            <FeatureItem {...f} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
