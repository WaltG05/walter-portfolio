import { Navbar } from "@/layout/Navbar";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Projects } from "@/sections/Projects";
import { Contact } from "@/sections/Contact";
import { TechStack } from "@/sections/Tech-Stack";
import { Footer } from "@/sections/Footer";

const puntos = Array.from({ length: 35 }, () => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  opacity: 0.2 + Math.random() * 0.4,
  duracion: 15 + Math.random() * 20,
  retraso: Math.random() * 5,
}));

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Global Background Dots */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        {puntos.map((p, i) => (
          <div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full"
            style={{
              backgroundColor: "#20b2a6",
              left: p.left,
              opacity: p.opacity,
              top: p.top,
              animation: `slow-drift ${p.duracion}s ease-in-out infinite`,
              animationDelay: `${p.retraso}s`,
            }}
          />
        ))}
      </div>
      <Navbar />
      <main>
        <Hero />
        <TechStack />
        <About />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}

export default App;
