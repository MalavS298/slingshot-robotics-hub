import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { Check, Heart, Users, Lightbulb, Target, Mail, MapPin, ChevronDown, Crown, Medal, Sparkles, Trophy, Instagram, type LucideIcon } from "lucide-react";
import { RobotImage } from "@/components/robot-image";

import saanviPhoto from "@/assets/team/saanvi.png.asset.json";
import anaishaPhoto from "@/assets/team/anaisha.png.asset.json";
import nihalPhoto from "@/assets/team/nihal.png.asset.json";
import saatvikPhoto from "@/assets/team/saatvik.png.asset.json";
import saiPhoto from "@/assets/team/sai.png.asset.json";
import pranayPhoto from "@/assets/team/pranay.png.asset.json";
import eshaannPhoto from "@/assets/team/eshaann.png.asset.json";
import malavPhoto from "@/assets/team/malav.png.asset.json";
import benoitPhoto from "@/assets/team/benoit.png.asset.json";
import taheemPhoto from "@/assets/team/taheem.png.asset.json";
import tarunPhoto from "@/assets/team/tarun.png.asset.json";
import kevinPhoto from "@/assets/team/kevin.png.asset.json";
import evanPhoto from "@/assets/team/evan.png.asset.json";
import ethanPhoto from "@/assets/team/ethan.png.asset.json";
import daiwikPhoto from "@/assets/team/daiwik.png.asset.json";
import srivanthPhoto from "@/assets/team/srivanth.png.asset.json";
import ftcScoutLogo from "@/assets/ftc-scout-glyph.png.asset.json";
import stemCampsPhoto from "@/assets/outreach/stem-camps.jpg.asset.json";
import pythonWorkshopsPhoto from "@/assets/outreach/python-workshops.jpg.asset.json";
import teamSupportPhoto from "@/assets/outreach/team-support.jpeg.asset.json";

const nav = [
  { to: "/", hash: "about", label: "About" },
  { to: "/", hash: "robot", label: "Robot" },
  { to: "/past-seasons", hash: "", label: "Past Seasons" },
  { to: "/awards", hash: "", label: "Awards" },
  { to: "/outreach", hash: "", label: "Outreach" },
  { to: "/sponsorship", hash: "", label: "Sponsorship" },
  { to: "/team", hash: "", label: "Team" },
  { to: "/", hash: "contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-primary-foreground/15 bg-primary/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-bold text-primary-foreground">Slingshot</span>
          <span className="text-xs text-primary-foreground/70">#20240</span>
        </Link>
        <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm" aria-label="Main navigation">
          {nav.map((n) => (
            <Link
              key={n.label}
              to={n.to}
              hash={n.hash}
              className="text-primary-foreground/80 hover:text-primary-foreground"
              activeProps={{ className: "font-semibold text-primary-foreground underline underline-offset-8 decoration-2" }}
              activeOptions={{ exact: true, includeHash: true }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-primary py-8 text-center text-sm text-primary-foreground">
      <p className="font-display">Slingshot #20240</p>
      <p className="mt-1 opacity-80">A FIRST Tech Challenge Robotics Team</p>
    </footer>
  );
}

export function SectionHead({ eyebrow, title, accent, sub }: { eyebrow?: string; title: string; accent?: string; sub: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center">
      {eyebrow && <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-glow">{eyebrow}</p>}
      <h2 className="font-display text-4xl font-bold md:text-5xl">
        {title} {accent && <span className="text-glow">{accent}</span>}
      </h2>
      <p className="mt-4 text-lg text-muted-foreground">{sub}</p>
    </div>
  );
}

function Section({ children, alt, id }: { children: ReactNode; alt?: boolean; id?: string }) {
  return <section id={id} className={`scroll-mt-28 px-4 py-20 ${alt ? "bg-secondary" : "bg-background"}`}><div className="mx-auto max-w-6xl">{children}</div></section>;
}

export function Hero() {
  return (
    <section
      className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-hero px-4 text-center text-primary-foreground"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width - 0.5) * -40}px`);
        e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height - 0.5) * -40}px`);
        e.currentTarget.style.setProperty("--sx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--sy", `${e.clientY - r.top}px`);
      }}
    >
      <div className="hero-grid absolute -inset-12 bg-grid opacity-20" />
      <div className="hero-spot pointer-events-none absolute inset-0" />
      <div className="relative">
        <span className="rounded-full bg-primary-foreground/15 px-4 py-1.5 text-sm font-semibold">FTC Robotics Team</span>
        <h1 className="mt-6 font-display text-6xl font-black md:text-8xl">Slingshot</h1>
        <p className="mt-2 font-display text-3xl font-bold opacity-90">#20240</p>
        <p className="mx-auto mt-6 max-w-xl text-lg opacity-90">Launching ideas into reality. We're a passionate team dedicated to innovation, teamwork, and having fun!</p>
        <div className="mt-8 flex justify-center gap-4">
          <Link to="/team" className="rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground shadow hover:opacity-90">Meet The Team</Link>
          <Link to="/" hash="robot" className="rounded-lg bg-accent px-6 py-3 font-semibold text-accent-foreground shadow hover:opacity-90">Our Robot</Link>
        </div>
      </div>
      <Link to="/" hash="about" className="absolute bottom-6 flex flex-col items-center text-sm opacity-80">Learn More<ChevronDown className="h-4 w-4" /></Link>
    </section>
  );
}

const values = [
  { icon: Heart, t: "Passion", d: "We love what we do and it shows in everything we build." },
  { icon: Users, t: "Teamwork", d: "Together we achieve more than we ever could alone." },
  { icon: Lightbulb, t: "Creativity", d: "We think outside the box to solve complex challenges." },
  { icon: Target, t: "Dedication", d: "We put in the work to make our ideas come to life." },
];

export function About() {
  return (
    <Section id="about" alt>
      <SectionHead eyebrow="Who we are" title="About Slingshot" sub="We're a FIRST Tech Challenge team building robots and having fun while giving back to our community." />
      <div className="grid items-center gap-8 rounded-2xl bg-card p-8 shadow-md md:grid-cols-2">
        <div className="space-y-4">
          <h3 className="font-display text-2xl font-bold">Our Story</h3>
          <p>We are a high school team from Westwood who build robots with a shared passion for engineering, programming, and problem-solving.</p>
          <p>United by curiosity and teamwork, we now take on tougher challenges each season and push each other to grow.</p>
        </div>
        <div className="flex flex-col items-center justify-center rounded-xl bg-hero py-12 text-primary-foreground">
          <span className="font-display text-6xl">⟟</span>
          <p className="mt-3 font-display text-xl font-bold">Aim High. Launch Far.</p>
          <p className="text-sm">Team #20240</p>
        </div>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((v) => (
          <div key={v.t} className="rounded-2xl bg-card p-6 text-center shadow-md">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-accent text-accent-foreground"><v.icon /></div>
            <h4 className="mt-4 font-display text-lg font-bold">{v.t}</h4>
            <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Robot() {
  return (
    <Section id="robot">
      <SectionHead eyebrow="Inside the machine" title="Meet Our Robot" sub="BIOBUZZ · 2026–2027 Season" />
      <RobotImage />
    </Section>
  );
}

type Achievement = { icon: LucideIcon; name: string; detail?: string; where: string; featured?: boolean };

export const decodeAchievements: Achievement[] = [
  { icon: Sparkles, name: "Inspire Award", detail: "2nd Place", where: "Qualifier" },
  { icon: Crown, name: "Winning Alliance Captain", where: "Qualifier" },
  { icon: Medal, name: "Division Finalist Alliance", detail: "1st Pick", where: "Regionals" },
  { icon: Lightbulb, name: "Think Award", detail: "2nd Place", where: "Regionals" },
  { icon: Heart, name: "FIRST Leadership Award", detail: "Finalist · Arhaan Jafri", where: "Regionals" },
  { icon: Trophy, name: "2026 FIRST Worlds Championship", where: "Worlds", featured: true },
];

export const awardSeasons: { name: string; years: string; achievements: Achievement[] }[] = [
  { name: "DECODE", years: "2025–2026", achievements: decodeAchievements },
  { name: "INTO THE DEEP", years: "2024–2025", achievements: [
    { icon: Sparkles, name: "Inspire Award", detail: "Winner", where: "Qualifiers" },
    { icon: Crown, name: "Winning Alliance", detail: "1st Pick", where: "Qualifiers" },
    { icon: Medal, name: "Finalist Alliance Captain", where: "Texas UIL States" },
  ] },
  { name: "CENTERSTAGE", years: "2023–2024", achievements: [
    { icon: Medal, name: "Finalist Alliance", detail: "2nd Pick", where: "Qualifiers" },
    { icon: Lightbulb, name: "Think Award", detail: "3rd Place", where: "Semi-Areas" },
  ] },
];

export function Awards() {
  return (
    <Section alt>
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-glow">Slingshot #20240</p>
        <h1 className="font-display text-4xl font-bold md:text-5xl">Our <span className="text-glow">Awards</span></h1>
      </div>
      <div className="space-y-14">
        {awardSeasons.map((season) => (
          <section key={season.name} aria-label={`${season.name} awards`}>
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-primary/30 pb-4">
              <h2 className="font-display text-2xl font-bold">{season.name}</h2>
              <p className="font-mono text-sm text-glow">{season.years} Season</p>
            </div>
            <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {season.achievements.map((achievement) => (
                <li key={achievement.name} className={`rounded-lg border p-5 ${achievement.featured ? "border-primary bg-hero text-primary-foreground" : "border-primary/20 bg-card"}`}>
                  <div className="flex items-start gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${achievement.featured ? "bg-primary-foreground/15" : "bg-accent text-accent-foreground"}`}><achievement.icon className="h-5 w-5" aria-hidden="true" /></span>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold leading-snug">{achievement.name}</h3>
                      {achievement.detail && <p className="mt-1 text-sm text-glow">{achievement.detail}</p>}
                    </div>
                  </div>
                  <p className="mt-5 font-mono text-xs uppercase tracking-wide text-muted-foreground">{achievement.where}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Section>
  );
}

export function PastSeasons() {
  return (
    <Section alt>
      <SectionHead title="Past" accent="Seasons" sub="DECODE · 2025–2026 Season" />
      <RobotImage robot="decode" />
    </Section>
  );
}

const outreachPrograms = [
  {
    title: "Team support", photo: teamSupportPhoto.url, alt: "Slingshot mentoring rookie FTC teams", width: 1920, height: 1440,
    bullets: [
      "Helped rookie teams get started with FTC.",
      "Guided and mentored teams as they built starter bots and helped them modify their robots.",
      "Provided parts lists and introductions to CAD and software.",
    ],
  },
  {
    title: "Python Workshops", photo: pythonWorkshopsPhoto.url, alt: "Students learning at computers during a Python workshop", width: 1920, height: 1081,
    bullets: [
      "Created our own four-week curriculum, kid2kid cs, to teach Python to children ages 8–12.",
      "Featured at Austin Public Library.",
      "Held independent Zoom sessions.",
    ],
  },
  {
    title: "STEM Camps", photo: stemCampsPhoto.url, alt: "Children building LEGO robots at a STEM camp", width: 1920, height: 1280,
    bullets: [
      "Collaborated with Westwood Robotics to teach core STEM values to younger children.",
      "Introduced children to FIRST values, FLL, and FTC.",
      "Held a four-week camp called Robocamp.",
      "Held four individual Mini Bots sessions to introduce children to STEM.",
    ],
  },
];

export function Outreach() {
  return (
    <Section alt>
      <SectionHead title="Our" accent="Outreach" sub="We're committed to inspiring the next generation of innovators through community engagement and STEM education." />
      <div className="grid gap-8 md:grid-cols-3">
        {outreachPrograms.map((i, index) => (
          <section key={i.title} className="overflow-hidden rounded-2xl border border-primary/20 bg-card shadow-md">
            <img src={i.photo} alt={i.alt} width={i.width} height={i.height} loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} className="aspect-[3/2] w-full object-cover" />
            <div className="space-y-5 p-6">
              <h3 className="text-center font-display text-xl font-bold">{i.title}</h3>
              <ul className="list-disc space-y-3 pl-5 text-sm leading-6 text-muted-foreground marker:text-glow">
                {i.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}

const sponsorBenefits = ["Logo on website", "Logo on social media", "Logo on shirt & displays", "Logo on robot"];

export const sponsorshipTiers = [
  { name: "Orange", tone: "tier-orange", price: "$99–299", benefits: [true, true, false, false] },
  { name: "Silver", tone: "tier-silver", price: "$300–699", benefits: [true, true, true, false] },
  { name: "Amethyst", tone: "tier-amethyst", price: "$700+", benefits: [true, true, true, true] },
] as const;

export function Sponsorship() {
  return (
    <Section alt>
      <SectionHead title="Become a" accent="Sponsor" sub="Your support helps us compete, learn, and inspire the next generation of engineers and innovators." />
      <div className="overflow-x-auto rounded-2xl bg-card shadow-md">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="sr-only">Sponsorship tiers and included logo placement benefits</caption>
          <thead>
            <tr className="bg-primary text-primary-foreground">
              <th scope="col" className="p-5 font-display text-lg">Sponsorship tier</th>
              {sponsorBenefits.map((benefit) => <th key={benefit} scope="col" className="p-5 text-center text-sm font-semibold">{benefit}</th>)}
            </tr>
          </thead>
          <tbody>
            {sponsorshipTiers.map((tier) => (
              <tr key={tier.name} className={`border-t border-primary-foreground/15 ${tier.tone}`}>
                <th scope="row" className="p-6">
                  <span className="font-display text-2xl font-bold">{tier.name}</span>
                  <span className="mt-1 block text-sm font-semibold text-glow">{tier.price}</span>
                </th>
                {tier.benefits.map((included, index) => (
                  <td key={sponsorBenefits[index]} className="p-6 text-center">
                    {included ? <><Check className="mx-auto h-7 w-7 text-glow" aria-hidden="true" /><span className="sr-only">Included</span></> : <span aria-label="Not included">—</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-12 text-center"><Link to="/" hash="contact" className="rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground shadow hover:opacity-90">Contact Us to Sponsor</Link></div>
    </Section>
  );
}

export const teamMembers = [
  { name: "Saanvi", category: "Hardware", photo: saanviPhoto.url, x: 200, y: 100, labelSide: "left" },
  { name: "Anaisha", category: "Hardware", photo: anaishaPhoto.url, x: 245, y: 255, labelSide: "left" },
  { name: "Nihal", category: "Hardware", photo: nihalPhoto.url, x: 290, y: 410, labelSide: "left" },
  { name: "Saatvik", category: "Hardware", photo: saatvikPhoto.url, x: 335, y: 565, labelSide: "left" },
  { name: "Kevin", category: "Hardware", photo: kevinPhoto.url, x: 380, y: 720, labelSide: "left" },
  { name: "Pranay", category: "Hardware", photo: pranayPhoto.url, x: 425, y: 875, labelSide: "left" },
  { name: "Srivanth", category: "Hardware", photo: srivanthPhoto.url, x: 470, y: 1030, labelSide: "left" },
  { name: "Eshaann", category: "Software", photo: eshaannPhoto.url, x: 1000, y: 100, labelSide: "right" },
  { name: "Malav", category: "Software", photo: malavPhoto.url, x: 928, y: 286, labelSide: "right" },
  { name: "Benoit", category: "Software", photo: benoitPhoto.url, x: 856, y: 472, labelSide: "right" },
  { name: "Taheem", category: "Software", photo: taheemPhoto.url, x: 784, y: 658, labelSide: "right" },
  { name: "Tarun", category: "Software", photo: tarunPhoto.url, x: 712, y: 844, labelSide: "right" },
  { name: "Sai", category: "Software", photo: saiPhoto.url, x: 640, y: 1030, labelSide: "right" },
  { name: "Evan", category: "Outreach", photo: evanPhoto.url, x: 555, y: 1270, labelSide: "right" },
  { name: "Ethan", category: "Outreach", photo: ethanPhoto.url, x: 555, y: 1480, labelSide: "left" },
  { name: "Daiwik", category: "Outreach", photo: daiwikPhoto.url, x: 555, y: 1690, labelSide: "right" },

] as const;

export function Team() {
  return (
    <Section alt>
      <div className="mx-auto mb-4 max-w-2xl text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-glow">Our people</p>
        <h2 className="font-display text-4xl font-bold md:text-5xl">Meet the <span className="text-glow">Team</span></h2>
      </div>

      <div className="mx-auto hidden w-full max-w-6xl md:block">
        <svg viewBox="0 0 1200 1800" className="h-auto w-full" role="img" aria-labelledby="team-shape-title team-shape-description">
          <title id="team-shape-title">Slingshot #20240 team members</title>
          <desc id="team-shape-description">Hardware and Software members form the two arms of a slingshot, with Outreach members along its handle.</desc>
          <defs>
            <clipPath id="team-portrait-clip" clipPathUnits="userSpaceOnUse"><circle r="62" /></clipPath>
          </defs>
          <path
            d="M200 100 L470 1030 L555 1140 L640 1030 L1000 100 M555 1140 L555 1690"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="10"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.55"
          />
          <text x="600" y="390" textAnchor="middle" className="fill-foreground font-display text-[42px] font-black tracking-wide">SLINGSHOT</text>
          <text x="600" y="440" textAnchor="middle" className="fill-glow font-display text-[22px] font-bold">#20240</text>
          {teamMembers.map((member) => {
            const labelX = member.labelSide === "left" ? -84 : 84;
            const labelAnchor = member.labelSide === "left" ? "end" : "start";
            return (
              <g key={member.name} transform={`translate(${member.x} ${member.y})`}>
                <title>{`${member.name} — ${member.category}`}</title>
                <circle r="69" fill="var(--card)" />
                <image
                  href={member.photo}
                  x="-62"
                  y="-62"
                  width="124"
                  height="124"
                  clipPath="url(#team-portrait-clip)"
                  preserveAspectRatio="xMidYMid slice"
                />
                <circle r="62" fill="none" stroke="var(--glow)" strokeWidth="5" />
                <text x={labelX} y="-4" textAnchor={labelAnchor} className="fill-foreground font-display text-[23px] font-bold">{member.name}</text>
                <text x={labelX} y="23" textAnchor={labelAnchor} className="fill-glow font-sans text-[14px] font-semibold uppercase tracking-[2px]">{member.category}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-x-5 gap-y-9 pt-10 min-[420px]:grid-cols-3 md:hidden">
        {teamMembers.map((member) => (
          <div key={member.name} className="flex flex-col items-center text-center">
            <div className="h-24 w-24 overflow-hidden rounded-full border-4 border-glow bg-card shadow-md min-[420px]:h-28 min-[420px]:w-28">
              <img src={member.photo} alt={member.name} className="h-full w-full object-cover" />
            </div>
            <h3 className="mt-3 font-display text-base font-bold">{member.name}</h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-glow">{member.category}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export const socialLinks = [
  { label: "FTC Scout", href: "https://ftcscout.org/teams/20240", className: "social-ftc", icon: "ftc-scout" },
  { label: "Instagram", href: "https://www.instagram.com/slingshot20240ftc/", className: "social-instagram", icon: "instagram" },
];

export function Contact() {
  return (
    <Section id="contact">
      <SectionHead eyebrow="Get in touch" title="Contact Slingshot" sub="Interested in sponsoring us or just want to say hi? We'd love to hear from you!" />
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        <div className="rounded-2xl bg-card p-8 shadow-md">
          <h3 className="font-display text-xl font-bold">Contact Info</h3>
          <div className="mt-6 space-y-5">
            <div className="flex gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground"><Mail className="h-5 w-5" /></div><div className="min-w-0"><p className="text-sm text-muted-foreground">Email</p><a href="mailto:slingshotftc@gmail.com" className="break-all font-medium">slingshotftc@gmail.com</a></div></div>
            <div className="flex gap-4"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground"><MapPin className="h-5 w-5" /></div><div><p className="text-sm text-muted-foreground">Location</p><p className="font-medium">Austin, Texas</p></div></div>
          </div>
          <hr className="my-6" />
          <p className="text-sm text-muted-foreground">Follow Us</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-md transition hover:brightness-110 ${link.className}`}>
                {link.icon === "ftc-scout" ? (
                  <img src={ftcScoutLogo.url} alt="" className="h-4 w-auto" />
                ) : (
                  <Instagram className="h-4 w-4" />
                )}
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col justify-center rounded-2xl bg-primary p-8 text-primary-foreground shadow-md">
          <h3 className="font-display text-2xl font-bold">Become a Sponsor</h3>
          <p className="mt-3 opacity-90">Help us compete and inspire the next generation of engineers! Your support makes a real difference in our team's ability to innovate and succeed.</p>
          <Link to="/sponsorship" className="mt-6 rounded-lg bg-accent py-3 text-center font-semibold text-accent-foreground hover:opacity-90">Sponsorship Info</Link>
        </div>
      </div>
    </Section>
  );
}
