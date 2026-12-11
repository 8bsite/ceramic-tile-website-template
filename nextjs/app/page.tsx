import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Glazes from '@/components/sections/Glazes';
import Patterns from '@/components/sections/Patterns';
import Maker from '@/components/sections/Maker';
import Making from '@/components/sections/Making';
import Projects from '@/components/sections/Projects';
import Samples from '@/components/sections/Samples';
import Trade from '@/components/sections/Trade';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Glazes />
        <Patterns />
        <Maker />
        <Making />
        <Projects />
        <Samples />
        <Trade />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
