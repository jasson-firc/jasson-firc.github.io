import { useLayoutEffect, useRef, useState } from "react";
import { motion, useSpring } from "motion/react";
import { Link } from "react-router-dom";
import Icon from "../../components/Icon";
import { Greeting } from "../../components/Lettering";
import { prepare } from "../../components/workstation";
import { curve, useMotion } from "../../effects/MotionState";

const screens = ["命令提示符", "笑脸", "爱心", "波形"];

function Computer({ active }) {
  const canvas = useRef(null);
  const draw = useRef(null);
  const start = useRef(-1000);
  const [mode, setMode] = useState(0);
  const x = useSpring(0, { stiffness: 95, damping: 19 });
  const y = useSpring(0, { stiffness: 95, damping: 19 });

  useLayoutEffect(() => {
    draw.current = prepare(canvas.current);
  }, []);

  useLayoutEffect(() => {
    let frame;
    let last = -100;
    const tick = (now) => {
      if (now - last > 40) {
        draw.current?.(
          active ? now / 1000 : 0,
          mode,
          active ? Math.max(0, 1 - (now - start.current) / 275) : 0,
          active,
        );
        last = now;
      }
      if (active) frame = requestAnimationFrame(tick);
    };
    tick(performance.now());
    if (!active) {
      x.jump(0);
      y.jump(0);
    }
    return () => cancelAnimationFrame(frame);
  }, [mode, active, x, y]);

  function track(event) {
    if (!active || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    x.set(((event.clientX - rect.left) / rect.width - 0.5) * 16);
    y.set(((event.clientY - rect.top) / rect.height - 0.5) * 12);
  }

  return (
    <motion.button
      className="computer"
      aria-label={"切换电脑屏幕，当前显示" + screens[mode]}
      onPointerMove={track}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={active ? { scale: 0.976 } : undefined}
      onClick={() => {
        start.current = performance.now();
        setMode((index) => (index + 1) % 4);
      }}
    >
      <motion.canvas style={{ x, y }} width="384" height="192" ref={canvas} aria-hidden="true" />
    </motion.button>
  );
}

export default function Home() {
  const { active } = useMotion();

  return (
    <div className="home">
      <Computer active={active} />
      <Greeting active={active} />
      <motion.div
        initial={{ opacity: 0, y: active ? 10 : 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: active ? 0.35 : 0, delay: active ? 0.48 : 0, ease: curve }}
      >
        <p className="intro">我用旧零件做小工具，记录身边的声音和光。</p>
        <div className="actions">
          <Link className="cta primary" to="/works">
            <Icon name="folder" />
            查看作品
          </Link>
          <Link className="cta" to="/contact">
            <Icon name="mail" />
            联系我
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
