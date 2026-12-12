/** 老式电视机开机：黑场扫过一条亮线，然后淡出。 */
export default function LoadingScreen({ onDone }) {
  return (
    <div
      className="boot"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.animationName === "boot") onDone();
      }}
    />
  );
}
