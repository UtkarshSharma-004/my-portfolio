import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Projects from "./Projects";
import Experience from "./Experience";
import Contact from "./Contact";
import { useEffect } from "react";

const Home = () => {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    }, 80);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <Hero />
      <Skills />
      <Projects />
      <Experience />
      <Contact />
    </>
  );
};

export default Home;
