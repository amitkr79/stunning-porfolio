import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection/HeroSection'
import AboutSection from '@/components/AboutSection/AboutSection'
import ProjectsSection from '@/components/ProjectsSection/ProjectsSection'
import ServicesSection from '@/components/ServicesSection/ServicesSection'
import Footer from '@/components/Footer/Footer'

export const metadata: Metadata = {
  title: 'Portfolio — Amit Kumar | Full-Stack Developer & Designer',

  description:
    'Full-stack developer and digital designer crafting high-performance web experiences for global clients. Available for freelance projects.',
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ServicesSection />
      <Footer />
    </>
  )
}
