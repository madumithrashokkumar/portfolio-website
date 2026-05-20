import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import UIUXProjects from './components/UIUXProjects'
import Branding from './components/Branding'
import Illustrations from './components/Illustrations'
import Posters from './components/Posters'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <main>
        <Hero />
        <About />
        <UIUXProjects />
        <Branding />
        <Illustrations />
        <Posters />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App