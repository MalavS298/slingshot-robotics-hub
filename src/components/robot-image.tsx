import biobuzzImage from "@/assets/robot-side-right-clean.png.asset.json";
import decodeImage from "@/assets/decode-robot.png.asset.json";

type RobotConfig = { season: string; game: string; image: string; alt: string; systems: readonly string[] };

export const robotConfigs: Record<"biobuzz" | "decode", RobotConfig> = {
  biobuzz: {
    season: "2026–27",
    game: "BIOBUZZ",
    image: biobuzzImage.url,
    alt: "Slingshot #20240 BIOBUZZ competition robot",
    systems: ["Mecanum Drivetrain", "Turret", "Deployable Ramp", "Butterfly Drivetrain", "Intake + Transfer", "Ball Blocker", "Ball Blocker Lights"],
  },
  decode: {
    season: "2025–26",
    game: "DECODE",
    image: decodeImage.url,
    alt: "Slingshot #20240 DECODE competition robot",
    systems: ["Intake", "Mecanum Drivetrain", "Custom Ball Blocker", "Shooter"],
  },
};

export function RobotImage({ robot = "biobuzz" }: { robot?: "biobuzz" | "decode" }) {
  const config = robotConfigs[robot];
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
          <img
            src={config.image}
            alt={config.alt}
            draggable={false}
            loading="lazy"
            className="h-[300px] w-full object-contain sm:h-[520px]"
          />
        </div>
        <div className="min-w-0 px-5 py-8 sm:px-8 lg:py-12">
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-glow">Subsystems</h3>
          <p className="mt-3 font-display text-2xl font-bold">{config.game}</p>
          <ol aria-label={`${config.game} subsystems`} className="mt-7 divide-y divide-primary/20 border-y border-primary/20">
            {config.systems.map((system, index) => (
              <li key={system} className="flex items-start gap-5 py-4">
                <span aria-hidden="true" className="pt-0.5 font-mono text-xs text-glow">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-sm font-medium tracking-wide">{system}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </figure>
  );
}
