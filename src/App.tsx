import { useEffect } from 'react'
import { Analytics } from '@vercel/analytics/react'
import './styles/globals.css'
import { Container } from './components/layout/Container.tsx'
import { Footer } from './components/layout/Footer.tsx'
import { Navbar } from './components/layout/Navbar.tsx'
import { About } from './components/sections/About.tsx'
import { Contact } from './components/sections/Contact.tsx'
import { Experience } from './components/sections/Experience.tsx'
import { Hero } from './components/sections/Hero.tsx'
import { Projects } from './components/sections/Projects.tsx'
import { ProjectGallery } from './components/sections/ProjectGallery.tsx'
import { useRevealAnimation } from './hooks/useDarkMode.ts'

function App() {
  const isAboutPage = window.location.pathname === '/about'
  const isProjectsPage = window.location.pathname === '/projects'
  useRevealAnimation()

  useEffect(() => {
    function scrollToHash() {
      const targetId = decodeURIComponent(window.location.hash.slice(1))
      if (targetId) {
        document.getElementById(targetId)?.scrollIntoView()
      }
    }

    scrollToHash()
    window.addEventListener('hashchange', scrollToHash)
    return () => window.removeEventListener('hashchange', scrollToHash)
  }, [])

  return (
    <Container>
      <Navbar />
      <main className="flex-grow">
        {isProjectsPage ? <ProjectGallery /> : isAboutPage ? <About /> : (
          <>
            <Hero />
            <Projects />
            <Experience />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <Analytics />
    </Container>
  )
}

export default App
