import { MotionConfig } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Background from "./components/Background";
import ScrollProgress from "./components/ScrollProgress";
import Reveal from "./components/Reveal";

function App() {
  return (
    <MotionConfig reducedMotion="user">

      <div
        id="top"
        className="relative min-h-screen bg-[#080808] text-white"
      >

        <ScrollProgress />
        <Background />

        <div className="relative z-10">

          <Navbar />

          
<main className="pt-24">

  <Hero />

  <Reveal>
    <About />
  </Reveal>

  <Reveal>
    <Skills />
  </Reveal>

  <Reveal>
    <Projects />
  </Reveal>

  <Reveal>
    <Contact />
  </Reveal>

</main>


          <Footer />

        </div>

      </div>

    </MotionConfig>
  );
}

export default App;
