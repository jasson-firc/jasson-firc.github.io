import { useEffect, useState } from "react";

export default function Footer() {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer>
      <span className="online">系统在线</span>
      <span>
        <svg viewBox="0 0 76 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M0 12h13l4-5 5 10 6-15 6 20 6-17 5 11 4-4h27" opacity=".6" />
          <path className="signal" strokeDasharray="26 106" d="M0 12h13l4-5 5 10 6-15 6 20 6-17 5 11 4-4h27" />
        </svg>
        <time aria-label="本地时间">{time.toTimeString().slice(0, 8)}</time>
      </span>
    </footer>
  );
}
