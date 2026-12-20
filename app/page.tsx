import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import { Ticker, About } from '@/components/Sections';
import Experience from '@/components/Experience';
import Work from '@/components/Work';
import Lab from '@/components/Lab';
import Life from '@/components/Life';

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Ticker />
        <About />
        <Experience />
        <Work />
        <Lab />
        <Life />
      </main>
    </>
  );
}
