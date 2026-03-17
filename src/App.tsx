import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Differentiators from './components/Differentiators';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-graphite-950 text-white font-sans selection:bg-gold-500 selection:text-graphite-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <PracticeAreas />
        <Differentiators />
        <Team />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
