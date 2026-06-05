import Hero from '../components/Hero'
import FeaturesStrip from '../components/FeaturesStrip'
import Collections from '../components/Collections'
import Process from '../components/Process'
import QuoteForm from '../components/QuoteForm'
import Faqs from '../components/Faqs'
import Seo from '../components/Seo'

export default function Home() {
  return (
    <>
      <Seo
        title="Luminous Elegance in Every Badge"
        path="/"
        description="High-fidelity floating LED badges, pendants and event branding, hand-finished in India and shipped worldwide."
      />
      <Hero />
      <FeaturesStrip />
      <Collections />
      <Process />
      <QuoteForm />
      <Faqs />
    </>
  )
}
