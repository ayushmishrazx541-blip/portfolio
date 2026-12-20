import AmbientBackdrop from './components/ui/AmbientBackdrop.jsx'
import BackToTop from './components/ui/BackToTop.jsx'
import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import ScrollProgress from './components/ui/ScrollProgress.jsx'
import SideRail from './components/ui/SideRail.jsx'
import About from './components/sections/About.jsx'
import Contact from './components/sections/Contact.jsx'
import Hero from './components/sections/Hero.jsx'
import Projects from './components/sections/Projects.jsx'
import Skills from './components/sections/Skills.jsx'
import { sectionIds } from './data/profile.js'
import { useActiveSection } from './hooks/useActiveSection.js'

export default function App() {
  const activeSection = useActiveSection(sectionIds)

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink text-mist">
      <a
        href="#main"
        className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-accent px-4 py-2 text-sm font-semibold text-ink focus:not-sr-only"
      >
        Skip to content
      </a>

      <AmbientBackdrop />
      <ScrollProgress />
      <SideRail />
      <Navbar activeSection={activeSection} />

      <main id="main" className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  )
}
