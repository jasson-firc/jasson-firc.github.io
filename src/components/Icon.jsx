const paths = {
  folder: "M2 6V4h7l3 3h10v13H2V6zm0 4h20",
  mail: "M2 5h20v14H2zM2 6l10 8L22 6",
  menu: "M2 5h20M2 12h20M2 19h20",
  close: "M4 4l16 16M4 20L20 4",
  pause: "M8 4v16M16 4v16",
  play: "M6 3l14 9-14 9z",
  copy: "M8 8h12v13H8zM4 16V3h12",
  done: "M3 12l6 6L21 6",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
};

export default function Icon({ name }) {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === "pause" ? 3 : 2}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
