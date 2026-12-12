import { useState } from "react";
import { motion } from "motion/react";
import { devices } from "../../components/Art";
import Icon from "../../components/Icon";
import { curve, useMotion } from "../../effects/MotionState";

const projects = [
  ["房间的声音", "口袋示波器用一条绿线画出屋里的声音。", "声音频率", 100, 900, 440],
  ["日光印记", "桌面传感器把一天的光照变化印在纸带上。", "日照时刻", 6, 18, 14],
  ["开饭铃", "用旧收音机的旋钮定时，车铃一响就开饭。", "计时时长", 1, 60, 25],
];

function Demo({ index }) {
  const [, , label, min, max, initial] = projects[index];
  const [value, setValue] = useState(initial);
  const text = [value + " Hz", String(value).padStart(2, "0") + ":00", value + " 分钟"][index];
  const fraction = (value - min) / (max - min);
  const wave = Array.from({ length: 301 }, (_, i) => (i ? "L" : "M") + i + " " + (33 + 20 * Math.sin((i * value) / 4800)).toFixed(1)).join("");

  return (
    <div className="demo">
      <svg viewBox="0 0 300 66" stroke="currentColor" fill="none" aria-hidden="true">
        {index === 0 ? (
          <g>
            <path d="M0 33H300" opacity=".3" />
            <path d={wave} strokeWidth="2" />
            <path d={wave} className="signal" strokeWidth="4" strokeDasharray="18 680" />
          </g>
        ) : index === 1 ? (
          <g fill="currentColor">
            {Array.from({ length: 49 }, (_, i) => {
              const height = 4 + Math.sin((i * Math.PI) / 48) * 52;
              return <rect key={i} x={i * 6 + 4} y={61 - height} width="3" height={height} opacity={i <= fraction * 48 ? 1 : 0.16} />;
            })}
          </g>
        ) : (
          <g transform="translate(150 33)">
            {Array.from({ length: 60 }, (_, i) => (
              <path key={i} d={"M0 -31v" + (i % 5 ? 3 : 6)} opacity={i < value ? 1 : 0.24} transform={"rotate(" + i * 6 + ")"} />
            ))}
            <path d="M0 3v-24" strokeWidth="3" transform={"rotate(" + value * 6 + ")"} />
            <circle r="3" fill="currentColor" />
          </g>
        )}
      </svg>
      <label>
        {label}
        <output>{text}</output>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          aria-label={label}
          aria-valuetext={text}
          onChange={(event) => setValue(+event.target.value)}
        />
      </label>
    </div>
  );
}

export default function Works() {
  const { active } = useMotion();
  const [selected, setSelected] = useState(null);
  const move = active ? "position" : false;

  return (
    <div className="page works">
      <motion.div layout={move} transition={{ duration: 0.3, ease: curve }} className="heading">
        <h1 tabIndex={-1}>我的作品</h1>
        <small>示例项目</small>
      </motion.div>
      <ul>
        {projects.map(([name, desc], index) => (
          <motion.li
            key={name}
            layout={move}
            initial={{ opacity: 0, x: active ? -16 : 0 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: active ? 0.32 : 0,
              delay: active ? 0.08 * index : 0,
              layout: { duration: 0.3, ease: curve },
            }}
          >
            <button
              aria-expanded={index === selected}
              aria-controls={"demo" + index}
              onClick={() => setSelected(selected === index ? null : index)}
            >
              {devices[index]}
              <span>
                <strong>{name}</strong>
                <span>{desc}</span>
              </span>
              <time>{2026 - index}</time>
              <Icon name={index === selected ? "minus" : "plus"} />
            </button>
            <div id={"demo" + index}>
              {selected === index && (
                <motion.div
                  initial={{ opacity: 0, y: active ? -8 : 0 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: active ? 0.28 : 0 }}
                >
                  <Demo index={index} />
                </motion.div>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
