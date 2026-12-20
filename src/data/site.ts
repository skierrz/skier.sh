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
  icon: "github" | "discord" | "youtube" | "x";
  hoverAccent: "white" | "purple" | "teal";
}

export interface SiteContent {
  domain: string;
  handle: string;
  title: string;
  description: string;
  disciplines: [string, string, string];
  statusPill: string;
  statusHeading: string;
  statusSubtext: string;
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
  title: "skier.sh - Modding, Systems & Design",
  description:
    "skier - game modding, native Rust systems, and low-level retro tools.",
  disciplines: ["Modding", "Systems", "Design"],
  statusPill: "Status: Active",
  statusHeading: "Building native apps, game mods & low-level tools",
  statusSubtext:
    "Pure-Rust desktop audio, Project+ Wii C++ plugins, and handheld homebrew",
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
      label: "GitHub",
      href: "https://github.com/skierrz",
      icon: "github",
      hoverAccent: "white",
    },
    {
      label: "Discord",
      href: "https://discord.gg/WHNtJd2KAJ",
      icon: "discord",
      hoverAccent: "purple",
    },
  ],
  copyrightYear: 2026,
};
