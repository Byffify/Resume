import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useEffect, type ReactNode } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { portfolio } from "../content/index.ts";
import { ThemeProvider } from "../theme/index.ts";
import { AboutPage } from "../pages/about/index.ts";
import { DesignSystemPage } from "../pages/design-system/index.ts";
import { HomePage } from "../pages/home/index.ts";
import { LearningPage } from "../pages/learning/index.ts";
import { NotFoundPage } from "../pages/not-found/index.ts";
import { Footer, SkipLink, TopNav } from "../shell/index.ts";

function Page({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

function useScrollOnNavigate() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let frame = 0;
    const started = performance.now();
    const seek = () => {
      const target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      else if (performance.now() - started < 1500) frame = requestAnimationFrame(seek);
    };
    frame = requestAnimationFrame(seek);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);
}

function Site() {
  const location = useLocation();
  useScrollOnNavigate();
  return (
    <>
      <SkipLink />
      <TopNav profile={portfolio.profile} />
      <main id="main" tabIndex={-1} className="overflow-x-clip">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Page><HomePage portfolio={portfolio} /></Page>} />
            <Route path="/about" element={<Page><AboutPage portfolio={portfolio} /></Page>} />
            <Route path="/learning/:slug" element={<Page><LearningPage portfolio={portfolio} /></Page>} />
            <Route path="/design-system" element={<Page><DesignSystemPage /></Page>} />
            <Route path="*" element={<Page><NotFoundPage /></Page>} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer name={portfolio.profile.name} updatedLabel={portfolio.profile.updatedLabel} />
    </>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <Site />
        </BrowserRouter>
      </MotionConfig>
    </ThemeProvider>
  );
}
