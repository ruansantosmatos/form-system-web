import { RevealOnScroll } from '@/src/components'
import { AiSection } from '@/src/features/landing/AiSection'
import { TrustBar } from '@/src/features/landing/TrustBar'
import { HowItWorks } from '@/src/features/landing/HowItWorks'
import { HeroSection } from '@/src/features/landing/HeroSection'
import { FeaturesGrid } from '@/src/features/landing/FeaturesGrid'
import { LandingHeader } from '@/src/features/landing/LandingHeader'
import { LandingFooter } from '@/src/features/landing/LandingFooter'
import { SecuritySection } from '@/src/features/landing/SecuritySection'
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from '@/src/utils/site-config'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'BRL',
  },
}

export default function LandingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="flex min-h-screen flex-col">
        <LandingHeader />
        <main className="flex-1">
          <HeroSection />
          <TrustBar />
          <RevealOnScroll>
            <FeaturesGrid />
          </RevealOnScroll>
          <RevealOnScroll>
            <HowItWorks />
          </RevealOnScroll>
          <RevealOnScroll>
            <AiSection />
          </RevealOnScroll>
          <RevealOnScroll>
            <SecuritySection />
          </RevealOnScroll>
        </main>
        <LandingFooter />
      </div>
    </>
  )
}
