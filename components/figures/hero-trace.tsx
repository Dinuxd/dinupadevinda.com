import drives from "@/content/figures/lane-change.json";

/* The turning-rate signal from the shortest recorded drive, with its marked lane changes. */
const drive = drives[0];
const WIDTH = 1600;
const HEIGHT = 300;
const x = (seconds: number) => (seconds / drive.seconds) * WIDTH;
const line = drive.yaw.map((v, i) => `${i ? "L" : "M"}${x(i / 5).toFixed(1)} ${(HEIGHT / 2 - v * 1.4).toFixed(1)}`).join("");

export function HeroTrace() {
  return (
    <svg className="hero-trace" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" aria-hidden="true">
      {drive.events.map(([start, end]) => <rect key={start} x={x(start)} y={0} width={x(end) - x(start)} height={HEIGHT} />)}
      <path d={line} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
