import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocation, useOutlet } from "react-router-dom";
import { pages } from "../config/site";
import { curve, useMotion } from "./MotionState";

/** 页面切换：淡入淡出。 */
export default function PageTransition() {
  const location = useLocation();
  const outlet = useOutlet();
  const { active } = useMotion();
  const moved = useRef(false);
  const first = useRef(true);
  const page = pages.find((item) => item.path === location.pathname);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    moved.current = true;
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.section
        key={location.pathname}
        aria-label={page?.label}
        ref={(el) => {
          if (el && moved.current) {
            el.querySelector("h1")?.focus({ preventScroll: true });
            moved.current = false;
          }
        }}
        initial={{ opacity: 0, y: active ? 14 : 0 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{
          opacity: 0,
          y: active ? -9 : 0,
          transition: { duration: active ? 0.14 : 0 },
        }}
        transition={{ duration: active ? 0.36 : 0, ease: curve }}
      >
        {outlet}
      </motion.section>
    </AnimatePresence>
  );
}
