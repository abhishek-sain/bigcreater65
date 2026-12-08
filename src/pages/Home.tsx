import { Seo, organizationJsonLd, websiteJsonLd, faqJsonLd } from '../seo/Seo'
import { Hero } from '../sections/Hero'
import { ValueProp } from '../sections/ValueProp'
import { ServicesSection } from '../sections/ServicesSection'
import { IndustriesSection } from '../sections/IndustriesSection'
import { WhyChooseUs } from '../sections/WhyChooseUs'
import { Process } from '../sections/Process'
import { PortfolioPreview } from '../sections/PortfolioPreview'
import { QuickCtaStrip } from '../sections/QuickCtaStrip'
import { JaipurSection } from '../sections/JaipurSection'
import { FaqSection } from '../sections/FaqSection'
import { FinalCta } from '../sections/FinalCta'
import { homeFaqs } from '../data/content'

export default function Home() {
  return (
    <>
      <Seo
        title="BIGCREATER65 | Software Development & Digital Marketing in Jaipur"
        description="BIGCREATER65 builds custom software, modern websites and digital products, and runs strategic digital marketing for businesses in Jaipur, across India, and internationally."
        path="/"
        jsonLd={[organizationJsonLd(), websiteJsonLd(), faqJsonLd(homeFaqs)]}
      />
      <Hero />
      <ValueProp />
      <ServicesSection />
      <QuickCtaStrip />
      <IndustriesSection />
      <WhyChooseUs />
      <Process />
      <PortfolioPreview />
      <JaipurSection />
      <FaqSection faqs={homeFaqs} />
      <FinalCta />
    </>
  )
}
