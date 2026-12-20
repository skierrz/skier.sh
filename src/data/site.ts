export interface ProjectItem {
  name: string;
  slug: string;
  description: string;
  stack: string;
  accent: "teal" | "purple";
  url: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: "globe" | "github" | "discord" | "youtube" | "x";
  hoverAccent: "white" | "purple" | "teal";
}

export interface FlagshipProject {
  badge: string;
  name: string;
  logoSrc: string;
  logoAlt: string;
  tagline: string;
  description: string;
  highlights: string[];
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel: string;
  secondaryCtaUrl: string;
}

export interface SiteContent {
  domain: string;
  handle: string;
  title: string;
  description: string;
  disciplines: [string, string, string];
  flagship: FlagshipProject;
  githubProfileUrl: string;
  githubHandleDisplay: string;
  featuredProjects: ProjectItem[];
  moreProjects: ProjectItem[];
  socials: SocialLink[];
  copyrightYear: number;
}

export const SITE: SiteContent = {
  domain: "skier.sh",
  handle: "skier",
  title: "skier.sh - 4Glory, Modding & Systems",
  description:
    "skier - creator of 4Glory (rollback netplay for Smash 4), Project+ mods, native Rust apps, and retro systems tools.",
  disciplines: ["Modding", "Systems", "Design"],
  flagship: {
    badge: "4glory.gg / Closed Alpha",
    name: "4Glory",
    logoSrc: "/assets/4glory-lockup.svg",
    logoAlt: "4Glory",
    tagline: "Rollback netplay for Smash 4",
    description:
      "Open-source 2-8 player rollback netplay for Super Smash Bros. for Wii U with a native PC runtime, matchmaking, rooms, Elo ranked, 1000 Hz GameCube support, and built-in mod support.",
    highlights: [
      "2-8P Rollback",
      "Native PC Runtime",
      "Ranked & Rooms",
      "Mod Support",
    ],
    primaryCtaLabel: "Visit 4glory.gg",
    primaryCtaUrl: "https://4glory.gg",
    secondaryCtaLabel: "4Glory Discord",
    secondaryCtaUrl: "https://discord.gg/QTs4UtcBSR",
  },
  githubProfileUrl: "https://github.com/skierrz",
  githubHandleDisplay: "github.com/skierrz",
  featuredProjects: [
    {
      name: "Project+ Training Mode Mod",
      slug: "pplus-training-mode",
      description:
        "Open-source practice lab for Project+ v3.2.1 with savestates, live replay takeover, 18 drills and scenarios, programmable CPUs, and 60 fps frame-data visuals.",
      stack: "C++ / Wii",
      accent: "teal",
      url: "https://github.com/skierrz/pplus-training-mode",
    },
    {
      name: "Astoria",
      slug: "astoria",
      description:
        "Lightweight pure-Rust Winamp Classic desktop music player for Spotify Premium and local audio, built without Electron, WebView, or Chromium.",
      stack: "Rust / Win32",
      accent: "purple",
      url: "https://github.com/skierrz/astoria",
    },
  ],
  moreProjects: [
    {
      name: "Project+ Physics Plugins",
      slug: "pplus-physics-plugins",
      description:
        "Standalone Syringe v0.6.0 drop-in .rel physics plugins for unmodified stock Project+ 3.2.1.",
      stack: "C++ / PPC",
      accent: "teal",
      url: "https://github.com/skierrz/pplus-physics-plugins",
    },
    {
      name: "Project+ Lag Test",
      slug: "pplus-lag-test",
      description:
        "Photodiode display and emulator latency testing suite built around Input Integrity's Lossless Adapter.",
      stack: "Python",
      accent: "purple",
      url: "https://github.com/skierrz/pplus-lag-test",
    },
    {
      name: "dscheevos",
      slug: "dscheevos",
      description:
        "Native RetroAchievements for Nintendo DS games running on DSi and 3DS hardware via nds-bootstrap.",
      stack: "C / DSi",
      accent: "teal",
      url: "https://github.com/skierrz/dscheevos",
    },
  ],
  socials: [
    {
      label: "4glory.gg",
      href: "https://4glory.gg",
      icon: "globe",
      hoverAccent: "teal",
    },
    {
      label: "GitHub",
      href: "https://github.com/skierrz",
      icon: "github",
      hoverAccent: "white",
    },
    {
      label: "Discord",
      href: "https://discord.gg/QTs4UtcBSR",
      icon: "discord",
      hoverAccent: "purple",
    },
  ],
  copyrightYear: 2026,
};
