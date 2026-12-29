import SmoothScroll from "@/components/animations/SmoothScroll";
import Cursor from "@/components/animations/Cursor";
import Loader from "@/components/ui/Loader";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";
import Navigation from "@/components/navigation/Navigation";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Projects from "@/components/projects/Projects";
import Skills from "@/components/skills/Skills";
import Experience from "@/components/experience/Experience";
import Contact from "@/components/contact/Contact";

export default function Page() {
  return (
    <>
      <Loader />
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />
      <Navigation />
      <BackToTop />
      <main id="top">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </>
  );
}
