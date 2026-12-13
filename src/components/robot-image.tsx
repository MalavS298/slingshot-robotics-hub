import biobuzzImage from "@/assets/robot-side-right-clean.png.asset.json";
import decodeImage from "@/assets/decode-robot.png.asset.json";

type RobotConfig = { season: string; game: string; image: string; alt: string };

export const robotConfigs: Record<"biobuzz" | "decode", RobotConfig> = {
  biobuzz: {
    season: "2026–27",
    game: "BIOBUZZ",
    image: biobuzzImage.url,
    alt: "Slingshot #20240 BIOBUZZ competition robot",
  },
  decode: {
    season: "2025–26",
    game: "DECODE",
    image: decodeImage.url,
    alt: "Slingshot #20240 DECODE competition robot",
  },
};

export function RobotImage({ robot = "biobuzz" }: { robot?: "biobuzz" | "decode" }) {
  const config = robotConfigs[robot];
  return (
    <figure className="overflow-hidden rounded-3xl border border-primary/30 bg-popover shadow-2xl shadow-primary/10">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-primary/20 px-5 py-4 sm:px-7">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Competition assembly <span className="text-glow">/ {config.season}</span>
        </p>
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-glow">{config.game} · Slingshot #20240</p>
      </div>
      <div className="flex items-center justify-center p-6 sm:p-12">
        <img
          src={config.image}
          alt={config.alt}
          draggable={false}
          className="max-h-[380px] w-auto max-w-full object-contain sm:max-h-[560px]"
        />
      </div>
    </figure>
  );
}
