import { useCallback, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { AcademySection } from './components/AcademySection';
import { ContactSection } from './components/ContactSection';
import { DemoShowcaseSection } from './components/DemoShowcaseSection';
import { DigitalSolutionsSection } from './components/DigitalSolutionsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PhilosophyScrollSection } from './components/PhilosophyScrollSection';
import { StudentPackSection } from './components/StudentPackSection';
import { TeamSection } from './components/TeamSection';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [inquiryTrack, setInquiryTrack] = useState('Digital Solutions');
  const [selectedServices, setSelectedServices] = useState([]);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const handleRequestInquiry = useCallback((context) => {
    if (context?.track) {
      setInquiryTrack(context.track);
    }
    if (Array.isArray(context?.services)) {
      setSelectedServices(context.services);
    } else {
      setSelectedServices([]);
    }
    setInquirySubmitted(false);

    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleTrackChange = useCallback((nextTrack) => {
    setInquiryTrack(nextTrack);
    setSelectedServices([]);
    setInquirySubmitted(false);
  }, []);

  const handleSelectSingleService = useCallback((serviceLabel) => {
    setSelectedServices(serviceLabel ? [serviceLabel] : []);
  }, []);

  return (
    <>
      <Navbar onRequestInquiry={handleRequestInquiry} />
      <main>
        <HeroSection onRequestInquiry={handleRequestInquiry} />
        <PhilosophyScrollSection />
        <DigitalSolutionsSection onRequestInquiry={handleRequestInquiry} />
        <StudentPackSection onRequestInquiry={handleRequestInquiry} />
        <DemoShowcaseSection onRequestInquiry={handleRequestInquiry} />
        <AcademySection onRequestInquiry={handleRequestInquiry} />
        <TeamSection />
        <ContactSection
          track={inquiryTrack}
          onTrackChange={handleTrackChange}
          selectedServices={selectedServices}
          onSelectSingleService={handleSelectSingleService}
          submitted={inquirySubmitted}
          onSubmittedChange={setInquirySubmitted}
        />
      </main>
      <Footer />
    </>
  );
}

export default App;
