import { createContext, useContext, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { pages, site } from "../config/site";
import { read, save } from "./storage";

const preference = matchMedia("(prefers-reduced-motion: reduce)");

const MotionContext = createContext(null);

export const curve = [0.18, 0.8, 0.2, 1];

function motionOn() {
  return !preference.matches && read("motion") !== "off";
}

export function MotionProvider({ children }) {
  const location = useLocation();
  const [active, setActive] = useState(motionOn);
  const [boot, setBoot] = useState(
    () => motionOn() && !read("boot" + location.pathname),
  );

  useEffect(() => {
    const update = () => setActive(motionOn());
    preference.addEventListener("change", update);
    save("boot" + location.pathname, "1");
    return () => preference.removeEventListener("change", update);
  }, [location.pathname]);

  useEffect(() => {
    const page = pages.find((item) => item.path === location.pathname);
    document.title = `${page ? page.label : site.title} · ${site.title}`;
  }, [location.pathname]);

  function toggle() {
    setBoot(false);
    save("motion", active ? "off" : "on");
    setActive(!active);
  }

  const value = {
    active,
    boot,
    toggle,
    finishBoot: () => setBoot(false),
  };

  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export function useMotion() {
  return useContext(MotionContext);
}
