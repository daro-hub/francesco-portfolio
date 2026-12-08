import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { AmuseApp } from "@/components/sections/AmuseApp";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import "./home.css";

// Scroll libero, sezioni a fondi alternati (scuro, chiaro, accento in fondo)
// che si sovrappongono come fogli: vedi DESIGN.md.
export default function HomePage() {
  return (
    <main className="home">
      <Hero />
      <About />
      <AmuseApp />
      <Projects />
      <Experience />
      <Education />
      <Contact />
    </main>
  );
}
