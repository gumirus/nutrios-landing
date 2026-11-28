import AppShellPreview from './components/AppShellPreview'
import AudienceCards from './components/AudienceCards'
import CtaBlock from './components/CtaBlock'
import Faq from './components/Faq'
import FeatureGrid from './components/FeatureGrid'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import ProblemCards from './components/ProblemCards'
import SafetyBlock from './components/SafetyBlock'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ProblemCards />
        <HowItWorks />
        <FeatureGrid />
        <AppShellPreview />
        <AudienceCards />
        <SafetyBlock />
        <Faq />
        <CtaBlock />
      </main>
      <Footer />
    </>
  )
}
