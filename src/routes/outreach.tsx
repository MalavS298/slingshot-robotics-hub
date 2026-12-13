import { createFileRoute } from "@tanstack/react-router";
import { Outreach } from "@/components/site";

export const Route = createFileRoute("/outreach")({
  head: () => ({
    meta: [
      { title: "Outreach | Slingshot FTC #20240" },
      { name: "description", content: "Explore Slingshot #20240 outreach: Team support, Python Workshops, and STEM Camps." },
      { property: "og:title", content: "Outreach | Slingshot FTC #20240" },
      { property: "og:description", content: "Explore Slingshot #20240 outreach: Team support, Python Workshops, and STEM Camps." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Outreach,
});
