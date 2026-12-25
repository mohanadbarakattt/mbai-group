import React, { Suspense, useEffect } from 'react';
import { later } from './lib/later';
import { Switch, Route, Router as WouterRouter, useLocation } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { TooltipProvider } from './autoleads/components/ui/tooltip';
import { Toaster } from './autoleads/components/ui/toaster';
import Navigation from './components/Navigation';
import HeroShow from './components/home/HeroShow';
import Ticker from './components/home/Ticker';
import Needs from './components/home/Needs';
import ProductIndex from './components/home/ProductIndex';
import ClipReel from './components/home/ClipReel';
import Process from './components/home/Process';
import Founder from './components/home/Founder';
import OpenTools from './components/home/OpenTools';
import Demos from './components/Demos';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AboutPage from './components/AboutPage';
import NotFound from './components/NotFound';
import Seo from './components/Seo';
import Consult from './components/home/Consult';
import FAQSection from './components/FAQSection';
import CookieConsent from './components/CookieConsent';
import { I18nProvider, useI18n } from './i18n';
import { HOME } from './i18n/home';
import { LazyMotion, MotionConfig } from 'motion/react';
import WhenReady from './components/motion/WhenReady';

const faqJsonLd = (l: 'en' | 'ar') => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  inLanguage: l,
  mainEntity: HOME[l].faq.items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});
const FAQ_JSONLD = { en: faqJsonLd('en'), ar: faqJsonLd('ar') };
const HOME_SEO = {
  en: ['Web design, apps and AI agents in Egypt and Dubai · MB AI Group', 'AI product studio in Cairo and Dubai. We design and build websites, apps, AI agents and video tools in Arabic and English, live in weeks.'],
  ar: ['شركة تصميم مواقع وتطبيقات في مصر ودبي، ووكلاء ذكاء اصطناعي · MB AI Group', 'استوديو منتجات في القاهرة ودبي. نصمم ونبني المواقع والتطبيقات ووكلاء الذكاء الاصطناعي وأدوات الفيديو بالعربية والإنجليزية، خلال أسابيع.'],
} as const;

const AutoLeadsHome = later(() => import('./autoleads/pages/Home'));
const ThreeArabyApp = later(() => import('./3araby/App'));
const BookPage = later(() => import('./pages/BookPage'));
const BookingsAdmin = later(() => import('./components/admin/BookingsAdmin'));
const PeopleAdmin = later(() => import('./components/admin/PeopleAdmin'));
const TestimonialsAdmin = later(() => import('./components/admin/TestimonialsAdmin'));
const VirloPage = later(() => import('./pages/ventures/VirloPage'));
const IbniPage = later(() => import('./pages/ventures/IbniPage'));
const TutPage = later(() => import('./pages/ventures/TutPage'));
const Be3lyPage = later(() => import('./pages/ventures/Be3lyPage'));
const ClipsPage = later(() => import('./pages/ClipsPage'));
const ScrollMotion = later(() => import('./components/motion/ScrollMotion'));
const motionFeatures = () => import('./components/motion/features').then((x) => x.default);
const BrandPage = later(() => import('./pages/BrandPage'));
const OpenSourcePage = later(() => import('./pages/OpenSourcePage'));
const PrivacyPolicy = later(() => import('./components/legal/PrivacyPolicy'));
const TermsOfService = later(() => import('./components/legal/TermsOfService'));

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-transparent text-[#4d5f59]">Loading…</div>
);

const queryClient = new QueryClient();

function Home() {
  const l = useI18n().locale === 'ar' ? 'ar' : 'en';
  return (
    <div className="min-h-screen bg-transparent text-[#0f201c] overflow-x-hidden">
      <Seo
        title={HOME_SEO[l][0]}
        description={HOME_SEO[l][1]}
        path={l === 'ar' ? '/ar' : '/'}
        translated="/"
        jsonLd={FAQ_JSONLD[l]}
      />
      <Navigation />
      <main>
        <LazyMotion features={motionFeatures} strict>
        <MotionConfig reducedMotion="user">
        <HeroShow />
        <Ticker />
        <Needs />
        <ProductIndex />
        <ClipReel />
        <Demos />
        <Process />
        <Founder />
        <Consult />
        <OpenTools />
        <FAQSection />
        <Contact />
        </MotionConfig>
        </LazyMotion>
        <WhenReady><ScrollMotion /></WhenReady>
      </main>
      <Footer />
    </div>
  );
}

/**
 * Scrolls to the #hash target after a fresh load or a cross-route navigation.
 * Browsers only auto-scroll to a hash on a real document load, and history
 * pushState (what wouter's <Link href="/#ventures"> does) never fires it — so
 * without this, /#demos and every "back to the portfolio" link lands at the top
 * of the page. Same-page anchor clicks are already handled in Navigation.
 */
function HashScroll() {
  const [location] = useLocation();
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    // Target may not be mounted yet on first paint; retry briefly, then give up.
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const el = document.getElementById(id);
      if (el) return el.scrollIntoView();
      if (tries++ < 20) timer = setTimeout(tick, 50);
    };
    tick();
    return () => clearTimeout(timer);
  }, [location]);
  return null;
}

function App({ path }: { path?: string }) {
  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider path={path}>
      <TooltipProvider>
        <WouterRouter ssrPath={path}>
          <HashScroll />
          <Switch>
            <Route path="/autoleads">
              <Suspense fallback={<div className="autoleads-page min-h-screen flex items-center justify-center bg-background text-foreground">Loading...</div>}>
                <Seo
                  title="AutoLeadss: AI WhatsApp Agents and Lead Pages · MB AI Group"
                  description="AI WhatsApp agents that reply in seconds, ask the right questions and book the visit. For clinics, real estate and beauty businesses in Egypt and the Gulf."
                  path="/autoleads"
                />
                <AutoLeadsHome />
              </Suspense>
            </Route>
            <Route path="/about">
              <AboutPage />
            </Route>
            <Route path="/virlo">
              <Suspense fallback={<PageLoader />}><VirloPage /></Suspense>
            </Route>
            <Route path="/ibni">
              <Suspense fallback={<PageLoader />}><IbniPage /></Suspense>
            </Route>
            <Route path="/tut">
              <Suspense fallback={<PageLoader />}><TutPage /></Suspense>
            </Route>
            <Route path="/be3ly">
              <Suspense fallback={<PageLoader />}><Be3lyPage /></Suspense>
            </Route>
            <Route path="/clips">
              <Suspense fallback={<PageLoader />}><ClipsPage /></Suspense>
            </Route>
            <Route path="/ar">
              <Home />
            </Route>
            <Route path="/ar/book">
              <Suspense fallback={<PageLoader />}><BookPage /></Suspense>
            </Route>
            <Route path="/book">
              <Suspense fallback={<PageLoader />}><BookPage /></Suspense>
            </Route>
            <Route path="/open-source">
              <Suspense fallback={<PageLoader />}><OpenSourcePage /></Suspense>
            </Route>
            <Route path="/brand">
              <Suspense fallback={<PageLoader />}><BrandPage /></Suspense>
            </Route>
            <Route path="/privacy">
              <Suspense fallback={<PageLoader />}><PrivacyPolicy /></Suspense>
            </Route>
            <Route path="/terms">
              <Suspense fallback={<PageLoader />}><TermsOfService /></Suspense>
            </Route>
            <Route path="/3araby">
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#f8f5f1] text-[#111111]">Loading...</div>}>
                <Seo
                  title="3araby — Egyptian Franco-Arabic Translator · MB AI Group demo"
                  description="An interactive demo translating Egyptian Franco-Arabic (Arabizi) into English and formal Arabic script, built by MB AI Group."
                  path="/3araby"
                />
                <ThreeArabyApp />
              </Suspense>
            </Route>
            <Route path="/admin/bookings">
              <Suspense fallback={<div className="min-h-screen" />}>
                <Seo title="Consultations · MB AI Group" description="Private list of consultations." path="/admin/bookings" noindex />
                <BookingsAdmin />
              </Suspense>
            </Route>
            <Route path="/admin/people">
              <Suspense fallback={<div className="min-h-screen" />}>
                <Seo title="Library emails · MB AI Group" description="Private list of people who use the library." path="/admin/people" noindex />
                <PeopleAdmin />
              </Suspense>
            </Route>
            <Route path="/admin">
              <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-slate-50 text-slate-900">Loading...</div>}>
                <Seo title="Admin — MB AI Group" description="Internal testimonials moderation dashboard." path="/admin" noindex />
                <TestimonialsAdmin />
              </Suspense>
            </Route>
            <Route path="/">
              <Home />
            </Route>
            <Route>
              <Seo title="Page not found — MB AI Group" description="This page doesn't exist — but the rest of MB AI Group is very much live." path="/404" noindex />
              <NotFound />
            </Route>
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
      <CookieConsent />
      </I18nProvider>
    </QueryClientProvider>
  );
}

/** Loads the code of the page at this address, so it can be drawn at once. */
export const ready = (path: string) => ({ '/autoleads': AutoLeadsHome, '/3araby': ThreeArabyApp, '/virlo': VirloPage, '/ibni': IbniPage, '/tut': TutPage, '/be3ly': Be3lyPage, '/clips': ClipsPage, '/book': BookPage, '/ar/book': BookPage, '/open-source': OpenSourcePage, '/brand': BrandPage, '/privacy': PrivacyPolicy, '/terms': TermsOfService } as Record<string, { load: () => Promise<unknown> }>)[path]?.load();

export default App;
