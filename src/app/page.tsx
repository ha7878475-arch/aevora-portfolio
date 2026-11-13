import { About } from '@/components/sections/About';
import { Contact } from '@/components/sections/Contact';
import { Expertise } from '@/components/sections/Expertise';
import { Hero } from '@/components/sections/Hero';
import { Process } from '@/components/sections/Process';
import { Projects } from '@/components/sections/Projects';
import { Services } from '@/components/sections/Services';
import { SpecializationStrip } from '@/components/sections/SpecializationStrip';
import { Toolkit } from '@/components/sections/Toolkit';

export default function HomePage() {
  return (
    <main id="main-content">
      <Hero />
      <SpecializationStrip />
      <About />
      <Expertise />
      <Projects />
      <Services />
      <Toolkit />
      <Process />
      <Contact />
    </main>
  );
}
