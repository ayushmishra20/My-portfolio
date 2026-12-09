import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="top" className="flex-1">
        <Hero />
        <Highlights />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Footer />
    </div>
  );
}
