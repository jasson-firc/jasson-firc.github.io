import { MotionConfig } from "motion/react";
import { useLocation } from "react-router-dom";
import { pages, site } from "../config/site";
import LoadingScreen from "../effects/LoadingScreen";
import { MotionProvider, useMotion } from "../effects/MotionState";
import PageTransition from "../effects/PageTransition";
import Backdrop from "./Backdrop";
import Footer from "./Footer";
import Navigation from "./Navigation";

function Shell() {
  const { active, boot, finishBoot } = useMotion();
  const location = useLocation();
  const page = pages.find((item) => item.path === location.pathname);

  return (
    <MotionConfig reducedMotion={active ? "never" : "always"}>
      <div
        className={`console ${active ? "live" : "still"} view-${page?.id ?? "home"}`}
        data-site-type={site.type}
        data-site-purpose={site.purpose}
      >
        <Backdrop />
        <Navigation />
        <main>
          <PageTransition />
        </main>
        <Footer />
        {boot && active && <LoadingScreen onDone={finishBoot} />}
      </div>
    </MotionConfig>
  );
}

export default function AppShell() {
  return (
    <MotionProvider>
      <Shell />
    </MotionProvider>
  );
}
