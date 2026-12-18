import { Bio } from "./components/Bio.tsx";
import { Booking } from "./components/Booking.tsx";
import { Footer } from "./components/Footer.tsx";
import { Gallery } from "./components/Gallery.tsx";
import { Grain } from "./components/Grain.tsx";
import { Header } from "./components/Header.tsx";
import { Hero } from "./components/Hero.tsx";
import { Music } from "./components/Music.tsx";
import { Shows } from "./components/Shows.tsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Grain />
      <Header />
      <main id="content">
        <Hero />
        <Bio />
        <Music />
        <Gallery />
        <Shows />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
