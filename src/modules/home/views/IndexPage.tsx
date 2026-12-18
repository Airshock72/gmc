import useLocale from 'src/hooks/useLocale.ts'
import useScrollReveal from 'src/hooks/useScrollReveal.ts'
import useSeo from 'src/hooks/useSeo.ts'
import HeroSection from 'src/modules/home/views/sections/HeroSection.tsx'
import TrustSection from 'src/modules/home/views/sections/TrustSection.tsx'
import AboutSection from 'src/modules/home/views/sections/AboutSection.tsx'
import ServicesSection from 'src/modules/home/views/sections/ServicesSection.tsx'
import ApproachSection from 'src/modules/home/views/sections/ApproachSection.tsx'
import GallerySection from 'src/modules/home/views/sections/GallerySection.tsx'
import ReviewsSection from 'src/modules/home/views/sections/ReviewsSection.tsx'
import AppointmentSection from 'src/modules/home/views/sections/AppointmentSection.tsx'
import ContactSection from 'src/modules/home/views/sections/ContactSection.tsx'

const IndexPage = () => {
  const { t } = useLocale()
  const ref = useScrollReveal<HTMLDivElement>()
  useSeo({ title: t.seo.title, description: t.seo.description })

  return (
    <div ref={ref}>
      <HeroSection />
      <TrustSection />
      <AboutSection />
      <ServicesSection />
      <ApproachSection />
      <GallerySection />
      <ReviewsSection />
      <AppointmentSection />
      <ContactSection />
    </div>
  )
}

export default IndexPage
