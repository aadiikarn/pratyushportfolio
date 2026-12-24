import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MobileHero from './components/MobileHero'
import About from './components/About'
import Expertise from './components/Expertise'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Education from './components/Education'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <main>
      <Navbar />
      <Hero />
      <MobileHero />
      <About />
      <Expertise />
      <Projects />
      <Experience />
      <Education />
      <Resume />
      <Contact />
      <Footer />
    </main>
  )
}