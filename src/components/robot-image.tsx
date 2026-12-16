import { useEffect, useId, useState } from "react";

type Subsystem = { name: string; description: string; x: number; y: number };
type RobotConfig = { season: string; game: string; image: string; alt: string; width: number; height: number; systems: readonly Subsystem[] };

export const robotConfigs: Record<"biobuzz" | "decode", RobotConfig> = {
  biobuzz: {
    season: "2026–27",
    game: "BIOBUZZ",
    image: "/images/robot-side-right-clean.png",
    alt: "Slingshot #20240 BIOBUZZ competition robot",
    width: 1200,
    height: 900,
    systems: [
      { name: "Mecanum Drivetrain", description: "Mecanum wheels power the robot's driving.", x: 66, y: 72 },
      { name: "Turret", description: "The turret carries the robot's scoring mechanism.", x: 51, y: 38 },
      { name: "Deployable Ramp", description: "Deployable ramp to intake from flowers.", x: 28, y: 69 },
      { name: "Intake + Transfer", description: "Intake and transfer move game pieces into the robot.", x: 37, y: 60 },
      { name: "Ball Blocker", description: "The ball blocker sits on top of the robot and has square lights mounted on it.", x: 73, y: 24 },
    ],
  },
  decode: {
    season: "2025–26",
    game: "DECODE",
    image: "/images/decode-robot.png",
    alt: "Slingshot #20240 DECODE competition robot",
    width: 827,
    height: 804,
    systems: [
      { name: "Intake", description: "The intake collects game pieces into the robot.", x: 38, y: 71 },
      { name: "Mecanum Drivetrain", description: "Mecanum wheels power the robot's driving.", x: 67, y: 86 },
      { name: "Custom Ball Blocker", description: "Custom ball blocker on the top of the robot.", x: 64, y: 10 },
      { name: "Shooter", description: "The shooter launches game pieces.", x: 53, y: 42 },
    ],
  },
};

export function RobotImage({ robot = "biobuzz" }: { robot?: "biobuzz" | "decode" }) {
  const config = robotConfigs[robot];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const detailsId = useId();
  useEffect(() => setReady(true), []);
  const selected = config.systems[selectedIndex] ?? config.systems[0];
  if (!selected) return null;
  return (
    <figure className="robot-display relative isolate overflow-hidden border-y border-primary/30 bg-popover">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/20 px-5 py-5 sm:px-7">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          The robot <span className="text-glow">/ {config.season}</span>
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-glow">{config.game} · Slingshot #20240</p>
      </figcaption>
      <div className="grid lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 items-center justify-center border-b border-primary/20 p-6 sm:p-10 lg:border-r lg:border-b-0">
          <div className="relative w-full max-w-[700px]">
          <img
            src={config.image}
            alt={config.alt}
            draggable={false}
            loading="lazy"
            width={config.width}
            height={config.height}
            className="robot-portrait block h-auto w-full select-none"
          />
          {ready && config.systems.map((system, index) => (
            <button
              key={system.name}
              type="button"
              aria-label={`Locate ${system.name}`}
              aria-pressed={index === selectedIndex}
              aria-controls={detailsId}
              title={system.name}
              onClick={() => setSelectedIndex(index)}
              className="absolute flex size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-glow"
              style={{ left: `${system.x}%`, top: `${system.y}%` }}
            >
              <span className={`flex size-7 items-center justify-center rounded-sm border-2 font-mono text-[10px] font-bold shadow-lg ${index === selectedIndex ? "border-glow bg-primary text-primary-foreground" : "border-glow/70 bg-background/90 text-glow"}`}>
                {String(index + 1).padStart(2, "0")}
              </span>
            </button>
          ))}
          </div>
        </div>
        <div className="min-w-0 px-5 py-8 sm:px-8 lg:py-12">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-glow">Subsystems</h3>
          <p className="mt-3 font-display text-2xl font-bold">{config.game}</p>
          <p className="mt-3 text-xs leading-5 text-muted-foreground">Select a square on the robot or a subsystem below to learn more.</p>
          <div id={detailsId} role="region" aria-label={`${config.game} subsystem details`} aria-live="polite" aria-atomic="true" className="mt-6 min-h-36 border-l-2 border-glow bg-background/60 p-4">
            <p className="font-mono text-xs text-glow">SYSTEM {String(config.systems.indexOf(selected) + 1).padStart(2, "0")}</p>
            <h4 className="mt-2 font-display text-lg font-bold">{selected.name}</h4>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{selected.description}</p>
          </div>
          <ol aria-label={`${config.game} subsystems`} className="mt-7 divide-y divide-primary/20 border-y border-primary/20">
            {config.systems.map((system, index) => (
              <li key={system.name}>
                <button type="button" aria-label={`Learn about ${system.name}`} aria-pressed={index === selectedIndex} aria-controls={detailsId} onClick={() => setSelectedIndex(index)} className={`flex min-h-12 w-full cursor-pointer items-start gap-5 px-2 py-4 text-left focus-visible:outline-2 focus-visible:outline-glow ${index === selectedIndex ? "bg-primary/15 text-glow" : "text-foreground"}`}>
                  <span aria-hidden="true" className="pt-0.5 font-mono text-xs text-glow">{String(index + 1).padStart(2, "0")}</span>
                  <span className="text-sm font-medium tracking-wide">{system.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </figure>
  );
}
