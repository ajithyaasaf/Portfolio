import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Technologies from "./components/Technologies";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="overflow-x-hidden bg-canvas text-ink antialiased selection:bg-accent/25 selection:text-ink">
      {/* Above-the-fold Hero Stage (Navbar + Hero full-bleed) */}
      <div className="relative flex min-h-screen flex-col border-b border-line">
        <Navbar />
        <Hero />
      </div>

      {/* Main Content Sections */}
      <div className="container mx-auto px-6 sm:px-8">
        <Stats />
        <About />
        <Technologies />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

export default App;