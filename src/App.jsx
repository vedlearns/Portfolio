
import { Header } from "./common/Header.jsx";
import { HeroSection } from "./components/HeroSection.jsx";
import { Introduction } from "./components/Introduction.jsx";
import { Expertise } from "./components/Expertise.jsx";
import { Projects } from "./components/Projects.jsx";
import { Contact } from "./components/Contact.jsx";
import { Footer } from "./common/Footer.jsx";
import { MusicPlayer } from "./common/MusicPlayer.jsx";
import { NotFound } from "./components/NotFound.jsx";

export default function App() {
  if (window.location.pathname !== "/") {
    return <NotFound />;
  }

  return (
    <>
      <main className="min-h-screen overflow-hidden bg-[#DED2B9] text-[#493B2D]">
        <Header />
        <HeroSection />
        <Introduction />
        <Expertise />
        <Projects />
        <Contact />
        <Footer />
      </main>
      <MusicPlayer />
    </>
  );
}
