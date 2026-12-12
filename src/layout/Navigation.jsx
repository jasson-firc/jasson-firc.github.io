import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { NavLink, useLocation } from "react-router-dom";
import Icon from "../components/Icon";
import { navigation, pages } from "../config/site";
import { curve, useMotion } from "../effects/MotionState";

export default function Navigation() {
  const { active, toggle } = useMotion();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const header = useRef(null);
  const menu = useRef(null);

  useEffect(() => {
    const dismiss = (event) => {
      if (!header.current.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menu.current.focus();
      }
    };
    const resize = () => setOpen(false);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    window.addEventListener("resize", resize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
      window.removeEventListener("resize", resize);
    };
  }, [open]);

  useEffect(() => setOpen(false), [location.pathname]);

  const label = active ? "暂停动效" : "开启动效";

  return (
    <header
      ref={header}
      data-position={navigation.position}
      data-mode={navigation.mode}
      onBlur={(event) => {
        if (event.relatedTarget && !header.current.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <NavLink to="/" className="brand" end onClick={() => setOpen(false)}>
        <svg viewBox="0 0 10 10" aria-hidden="true" fill="currentColor">
          <path fillRule="evenodd" d="M0 0h8v1h1v4H8v1H6v1h1v1h1v1h1v1H6V9H5V8H4V7H3v3H0zM3 2v2h3V2z" />
        </svg>
        张三的工作台
      </NavLink>
      <div className="controls">
        <button
          className="icon menu"
          ref={menu}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? "收起菜单" : "展开菜单"}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
        <nav id="navigation" className={open ? "expanded" : ""} aria-label="主导航">
          {pages.map((page) => (
            <NavLink
              key={page.id}
              to={page.path}
              end={page.path === "/"}
              onClick={() => {
                if (open) menu.current.focus();
                setOpen(false);
              }}
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId={active ? "brackets" : undefined}
                      className="brackets"
                      aria-hidden="true"
                      transition={{ duration: 0.29, ease: curve }}
                    />
                  )}
                  {page.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <button className="icon toggle" onClick={toggle} aria-label={label} title={label}>
          <Icon name={active ? "pause" : "play"} />
        </button>
      </div>
    </header>
  );
}
