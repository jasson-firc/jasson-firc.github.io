export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="dots" />
      <svg className="floor" preserveAspectRatio="none" viewBox="0 0 1200 400" stroke="currentColor">
        {Array.from({ length: 41 }, (_, i) => (
          <line key={i} x1={600 + (i - 20) * 32} y1="0" x2={600 + (i - 20) * 161} y2="400" />
        ))}
        {[0, 9, 20, 34, 51, 73, 101, 136, 182, 241, 318, 399].map((y) => (
          <line key={"y" + y} x1="0" x2="1200" y1={y} y2={y} />
        ))}
      </svg>
    </div>
  );
}
