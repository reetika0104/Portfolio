import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackgroundBlobs } from "@/components/ui/BackgroundBlobs";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { BackToTop } from "@/components/ui/BackToTop";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Skills } from "@/sections/Skills";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Certifications } from "@/sections/Certifications";
import { Leadership } from "@/sections/Leadership";
import { Achievements } from "@/sections/Achievements";
import { Guestbook } from "@/sections/Guestbook";
import { Contact } from "@/sections/Contact";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <BackgroundBlobs />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Leadership />
        <Achievements />
        <Guestbook />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
