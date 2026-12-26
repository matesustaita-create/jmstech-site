import HolidayNotice from './components/HolidayNotice';
import { Holiday, useHolidaySchedule, whatsapp } from './holiday';
import { Suspense, lazy, useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';

const About = lazy(() => import('./components/About'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));
const BusinessHero = lazy(() => import('./components/BusinessHero'));
const HowItWorks = lazy(() => import('./components/HowItWorks'));
const SectionDivider = lazy(() => import('./components/SectionDivider'));
const PopularHomeServices = lazy(() => import('./components/PopularHomeServices'));
const FAQ = lazy(() => import('./components/FAQ'));

function App() {
  const holiday = useHolidaySchedule();
  const [activeView, setActiveView] = useState<'home' | 'business'>('home');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFooterQuickLinkClick = (target: string) => {
    if (target === 'home') {
      setActiveView('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (target === 'contact') {
      setActiveView('home');
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    if (activeView === 'business') {
      setActiveView('home');
      setTimeout(() => scrollToSection(target), 50);
    } else {
      scrollToSection(target);
    }
  };

  // Handle deep links like /#how-it-works or /#contact
  useEffect(() => {
    const hash = window.location.hash?.replace('#', '');
    if (!hash) return;

    if (hash === 'for-business') {
      setActiveView('business');
      return;
    }

    setActiveView('home');

    const timeout = setTimeout(() => {
      scrollToSection(hash);
    }, 200);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <Holiday.Provider value={holiday}>
    <div className="min-h-screen bg-gradient-to-b from-[#0a2d38] to-[#0a1e26] text-white overflow-x-hidden">
      <Header
        activeView={activeView}
        onViewChange={setActiveView}
        onNavigate={scrollToSection}
      />
      {holiday && <HolidayNotice />}
      <main>
        {holiday && (
          <aside aria-label="Holiday update" className="bg-[#104A5B] pt-36 px-4 pb-6">
            <div className="mx-auto max-w-5xl rounded-xl border border-cyan-300/40 bg-[#0a2d38] p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center gap-5">
              <div className="flex-1">
                <p className="text-xs uppercase font-bold tracking-widest text-cyan-300">Limited availability · 29 Dec – 10 Feb</p>
                <p className="mt-2 text-xl font-bold">Workshop and on-site visits resume 11 February 2027</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">I’m on annual leave and can’t take calls or accept drop-offs. For quotes, February bookings or occasional remote support, send me a message. I’ll check in periodically.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a className="rounded-lg bg-cyan-300 px-4 py-3 font-semibold text-[#0a2d38] hover:bg-white hover:text-[#0a2d38]" href={whatsapp}>WhatsApp</a>
                <a className="rounded-lg border border-cyan-300 px-4 py-3 text-white" href="mailto:mateo@jmstech.com.au">Email me</a>
              </div>
            </div>
          </aside>
        )}
        {activeView === 'home' ? (
          <>
            <Hero onContactClick={() => scrollToSection('contact')} />
            <Suspense fallback={null}>
              <SectionDivider color="#0e3e4c" />
              <div id="how-it-works">
                <HowItWorks onQuickContactClick={() => scrollToSection('contact')} />
              </div>
              <SectionDivider color="#0c2f3a" />
              <div id="popular-services">
                <PopularHomeServices />
              </div>
              <SectionDivider color="#0c2f3a" />
              <div id="about">
                <About />
              </div>
              <SectionDivider color="#0e3e4c" />
              <div id="faq">
                <FAQ />
              </div>
              <SectionDivider color="#0d3745" />
              <Contact />
            </Suspense>
          </>
        ) : (
          <Suspense fallback={null}>
            <div id="for-business">
              <BusinessHero onBackToHome={() => setActiveView('home')} />
            </div>
          </Suspense>
        )}
      </main>
      <Suspense fallback={null}>
        <Footer
          onServiceClick={() => scrollToSection('contact')}
          onQuickLinkClick={handleFooterQuickLinkClick}
        />
      </Suspense>
    </div>
    </Holiday.Provider>
  );
}

export default App;
