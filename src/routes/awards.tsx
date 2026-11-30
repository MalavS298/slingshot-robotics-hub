import { createFileRoute } from "@tanstack/react-router";
import { Awards } from "@/components/site";

export const Route = createFileRoute("/awards")({
  head: () => ({
    meta: [
      { title: "Awards | Slingshot FTC #20240" },
      { name: "description", content: "Slingshot #20240 achievements from DECODE 2025–2026, INTO THE DEEP 2024–2025, and CENTERSTAGE 2023–2024." },
      { property: "og:title", content: "Awards | Slingshot FTC #20240" },
      { property: "og:description", content: "Explore Slingshot's awards across DECODE, INTO THE DEEP, and CENTERSTAGE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Awards,
});