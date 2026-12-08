import About from "./components/About";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Research from "./components/Research";
// import RSS2026Featured from "./components/RSS2026Featured";
import SemanticDemoFeatured from "./components/SemanticDemoFeatured";
import Skills from "./components/Skills";
// import WorldMap from "./components/WorldMap";

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav />
      <main>
        {/* Featured entry point; shelve by commenting out (as RSS2026Featured). The portfolio continues below. */}
        {/* <RSS2026Featured /> */}
        <SemanticDemoFeatured />
        <Hero />
        <About />
        <Experience />
        <Research />
        <Projects />
        <Education />
        {/* <WorldMap /> */}
        <Skills />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
