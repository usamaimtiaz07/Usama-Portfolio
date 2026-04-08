import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* Remaining sections with hero-bg.png background */}
        <div
          className="relative bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url(/assets/hero-bg.png)' }}
        >
          <div className="absolute inset-0 bg-slate-900/82 pointer-events-none" aria-hidden />
          <div className="relative z-10">
            <About />
            <Experience />
            <Projects />
            <Education />
            <Skills />
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default App
