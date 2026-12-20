import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import { Ticker, About } from '@/components/Sections';
import Experience from '@/components/Experience';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Experience />
      </main>
    </>
  );
}
