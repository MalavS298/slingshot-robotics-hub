import { describe, expect, it } from "vitest";

import { decodeAchievements, socialLinks, sponsorshipTiers, teamMembers } from "@/components/site";

describe("Team members", () => {
  it("lists all 16 members with only their assigned team category", () => {
    expect(teamMembers).toHaveLength(16);
    expect(teamMembers.filter((member) => member.category === "Hardware").map((member) => member.name)).toEqual(["Saanvi", "Anaisha", "Nihal", "Saatvik", "Kevin", "Pranay", "Srivanth"]);
    expect(teamMembers.filter((member) => member.category === "Software").map((member) => member.name)).toEqual(["Eshaann", "Malav", "Benoit", "Taheem", "Tarun", "Sai"]);
    expect(teamMembers.filter((member) => member.category === "Outreach").map((member) => member.name)).toEqual(["Evan", "Ethan", "Daiwik"]);
    expect(teamMembers.every((member) => !("bio" in member))).toBe(true);
  });
  it.each([["Sai", "Software"], ["Kevin", "Hardware"], ["Srivanth", "Hardware"]])("assigns %s to %s", (name, category) => {
    expect(teamMembers.find((member) => member.name === name)?.category).toBe(category);
  });
});

describe("Sponsorship tiers", () => {
  it("offers Orange from $99–299 with website and social media logos", () => {
    expect(sponsorshipTiers[0]).toMatchObject({
      name: "Orange",
      price: "$99–299",
      benefits: [true, true, false, false],
    });
  });

  it("offers Silver from $300–699 and adds shirt and display logos", () => {
    expect(sponsorshipTiers[1]).toMatchObject({
      name: "Silver",
      price: "$300–699",
      benefits: [true, true, true, false],
    });
  });

  it("offers Amethyst from $700+ with every logo placement", () => {
    expect(sponsorshipTiers[2]).toMatchObject({
      name: "Amethyst",
      price: "$700+",
      benefits: [true, true, true, true],
    });
  });
});

describe("Follow Us links", () => {
  it("links to the team Instagram instead of FIRST Inspires", () => {
    expect(socialLinks).toEqual([
      { label: "FTC Scout", href: "https://ftcscout.org/teams/20240", className: "social-ftc", icon: "ftc-scout" },
      { label: "Instagram", href: "https://www.instagram.com/slingshot20240ftc/", className: "social-instagram", icon: "instagram" },
    ]);
    expect(socialLinks.some((link) => link.href.includes("firstinspires"))).toBe(false);
  });
});

describe("DECODE season achievements", () => {
  it("shows every award the team earned with the DECODE robot", () => {
    expect(decodeAchievements.map((achievement) => achievement.name)).toEqual([
      "Inspire Award",
      "Winning Alliance Captain",
      "Division Finalist Alliance",
      "Think Award",
      "FIRST Leadership Award",
      "2026 FIRST Worlds Championship",
    ]);
  });

  it.each([
    ["Inspire Award", "2nd Place", "Qualifier"],
    ["Division Finalist Alliance", "1st Pick", "Regionals"],
    ["Think Award", "2nd Place", "Regionals"],
    ["FIRST Leadership Award", "Finalist · Arhaan Jafri", "Regionals"],
  ])("shows %s as %s at %s", (name, detail, where) => {
    expect(decodeAchievements.find((achievement) => achievement.name === name)).toMatchObject({ detail, where });
  });

  it("lists Winning Alliance Captain as a qualifier result", () => {
    expect(decodeAchievements.find((achievement) => achievement.name === "Winning Alliance Captain")).toMatchObject({ where: "Qualifier" });
  });

  it("shows the 2026 FIRST Worlds Championship as a worlds result", () => {
    expect(decodeAchievements.find((achievement) => achievement.name === "2026 FIRST Worlds Championship")).toMatchObject({ where: "Worlds" });
  });
});
