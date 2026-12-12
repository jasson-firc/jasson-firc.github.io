import { useLayoutEffect, useRef } from "react";
import { useMotion } from "../../effects/MotionState";

function Instrument({ active }) {
  const trace = useRef(null);

  useLayoutEffect(() => {
    let frame;
    let last = -100;
    function draw(time) {
      if (time - last >= 40) {
        let path = "";
        for (let n = 0; n <= 360; n++) {
          const angle = (n * Math.PI) / 180;
          path +=
            (n ? "L" : "M") +
            (130 + 98 * Math.sin(3 * angle + 0.76 + time * 0.00048)).toFixed(1) +
            " " +
            (130 + 92 * Math.sin(4 * angle)).toFixed(1);
        }
        trace.current.setAttribute("d", path);
        last = time;
      }
      if (active) frame = requestAnimationFrame(draw);
    }
    draw(0);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <svg className="instrument" viewBox="0 0 260 260" stroke="currentColor" fill="none" aria-hidden="true">
      <defs>
        <pattern id="grid" width="24" height="24" x="10" y="10" patternUnits="userSpaceOnUse">
          <path d="M0 24V0h24" opacity=".35" />
        </pattern>
      </defs>
      <path fill="url(#grid)" opacity=".45" d="M10 10h240v240H10zM10 130h240M130 10v240" />
      <path d="M10 28V10h18m204 0h18v18M10 232v18h18m204 0h18v-18" />
      <path ref={trace} strokeWidth="1.8" />
    </svg>
  );
}

export default function About() {
  const { active } = useMotion();

  return (
    <div className="split page">
      <Instrument active={active} />
      <div className="bio">
        <h1 tabIndex={-1}>关于我</h1>
        <p>我是张三，喜欢把拆下来的旧零件做成小工具。我的第一只厨房计时器，用的是坏收音机上的旋钮和自行车上的铃铛。</p>
        <p>房间里嗡嗡作响的是什么音调？阳光每天几点照到桌角？现在，我做些小仪器，专门记录这些容易忽略的变化。</p>
        <small>虚构人物简介</small>
      </div>
    </div>
  );
}
