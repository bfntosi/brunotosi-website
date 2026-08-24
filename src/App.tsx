import Nav from './components/Nav'
import Hero from './components/Hero'
import Approach from './components/Approach'
import Work from './components/Work'
import Currently from './components/Currently'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Nav />
      <Hero />
      <Approach />
      <Work />
      <Currently />
      <Contact />
    </div>
  )
}
