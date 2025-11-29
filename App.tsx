import React, { useRef, createRef } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About'; // Now "Intro"
import { Products } from './components/Products'; // Now "Features Zigzag"
import { Gallery } from './components/Gallery'; // Now "Menu"
import { Contact } from './components/Contact'; // Now "Reviews"
import { Footer } from './components/Footer';
import { useScrollspy } from './hooks/useScrollspy';
import { NAV_LINKS } from './constants';

export default function App() {
  const sectionRefs = useRef(NAV_LINKS.map(() => createRef<HTMLElement>()));
  const activeSection = useScrollspy(sectionRefs.current.map(ref => ({ current: ref.current })), {
    rootMargin: '-30% 0px -70% 0px',
  });

  return (
    <div className="bg-spirit-beige text-spirit-dark antialiased">
      <Header activeSection={activeSection} />
      <main>
        <Hero ref={sectionRefs.current[0]} />
        <About ref={sectionRefs.current[1]} />
        <Products ref={sectionRefs.current[2]} />
        <Gallery ref={sectionRefs.current[3]} />
        <Contact ref={sectionRefs.current[4]} />
      </main>
      <Footer />
    </div>
  );
}