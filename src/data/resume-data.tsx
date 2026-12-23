import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Wesley Coetzee",
  initials: "WC",
  location: "Auckland, New Zealand, NZST",
  locationLink: "https://www.google.com/maps/place/Auckland",
  about: "Tech Lead at IDEXX. Previously Principal Software Engineer at Eneco.",
  avatarUrl: "https://avatars.githubusercontent.com/u/15249642?v=4",
  personalWebsiteUrl: "https://www.wezzcoetzee.com",
  contact: {
    email: "hello@wezzcoetzee.com",
    tel: "+64225316967",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/wezzcoetzee",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/wesleycoetzee/",
        icon: LinkedInIcon,
      },
      {
        name: "X",
        url: "https://x.com/wezzcoetzee",
        icon: XIcon,
      },
    ],
  },
  profile: [
    "I helped design Eneco's Virtual Power Plant, which steered assets representing more than 50% of Dutch electricity demand. I led the team, designed the solution that cut battery onboarding from six months to two weeks, and spoke about the architecture at GOTO Amsterdam.",
    "Today I lead four engineers at IDEXX building the platform vet clinics use to reach pet owners by email and SMS. I'm also part of the team building our software factory, where I help set the standards for how agents get work and how they show what they've verified.",
    "Twelve years across energy, online gaming and veterinary software, in South Africa, the Netherlands and New Zealand.",
  ],
  education: [
    {
      school: "Nelson Mandela University",
      degree:
        "NDip Information Technologies (Software Engineering)",
      start: "Jan 2010",
      end: "Dec 2013",
    },
  ],
  work: [
    {
      company: "IDEXX",
      link: "https://www.idexx.com",
      badges: ["Auckland, New Zealand"],
      about: "ezyVet is a cloud-based veterinary practice management software, and Vello is its integrated client engagement platform, developed by IDEXX to help vet clinics communicate with pet owners.",
      positions: [
        {
          title: "Tech Lead",
          technologies: ["TypeScript", "Go", "NestJS", "AWS", "Kafka", "DynamoDB", "PostgreSQL", "MCP"],
          start: "Apr 2026",
          end: "Current",
          description: [
            "Lead four engineers building Vello's email and SMS campaign tools for vet clinics.",
            "Help set the standards for the Intent Spec Plan, which our software factory team uses to give agents work.",
            "Work with the team to define how agents show which requirements they verified and where gaps remain.",
            "Build and distribute AI plugins and skills used by teams across IDEXX."
          ]
        },
        {
          title: "Senior Software Engineer",
          technologies: [],
          start: "Dec 2025",
          end: "Apr 2026",
          description: [
            "Provided technical direction for Vello's marketing platform before moving into the Tech Lead role.",
            "Built MCP servers that let internal teams query how the system is being used.",
            "Led improvements to monitoring and observability with Datadog."
          ]
        }
      ]
    },
    {
      company: "Web Next",
      link: "https://www.linkedin.com/company/webdotnext/",
      badges: ["Worldwide"],
      about: "My own company. I've built web apps, loyalty platforms and trading tools for clients in South Africa and worldwide, and I'm now building a SaaS product under it.",
      positions: [
        {
          title: "Software Consultant & Founder",
          technologies: ["TypeScript", "Go", "NestJS", "React", "PostgreSQL", "Redis", "Azure", "Solidity"],
          start: "Mar 2020",
          end: "Current",
          description: [
            "Building a SaaS product, not yet launched.",
            "Built four progressive web apps for RCL Foods in South Africa: two loyalty platforms, a people management app and a rewards platform integrated with a third-party insurance provider.",
            "Built trading tools, including a risk management app, a data-driven DCA bot and a copy trading bot."
          ]
        }
      ]
    },
    {
      company: "Eneco",
      link: "https://www.eneco.nl",
      badges: ["Rotterdam, The Netherlands"],
      about: "Eneco is a major, international energy company, primarily operating in the Netherlands, Belgium, Germany, and the UK, focused on helping consumers and businesses transition to sustainable energy.",
      positions: [
        {
          title: "Principal Software Engineer",
          technologies: ["C#", "Azure", "Kafka", "Event Hubs", "Service Bus", "Cosmos DB", "RabbitMQ", "Event-driven architecture"],
          start: "Jun 2025",
          end: "Dec 2025",
          description: [
            "Led a cross-functional team of 4 developers and 2 automation engineers.",
            "Led the investigation and designed the solution that cut battery onboarding from 6 months to 2 weeks.",
            "Designed the multi-region setup for the VPP, enabling a more resilient system.",
            "Designed the migration strategy to move to a new hosting provider.",
            "Implemented standards across teams to reduce technical debt, including shared standards for Claude Code and GitHub Copilot."
          ]
        },
        {
          title: "Senior Software Engineer (Tech Lead)",
          technologies: [],
          start: "Aug 2024",
          end: "Jun 2025",
          description: [
            "Led technical work on the Virtual Power Plant, a replacement for the old asset steering system.",
            "Architected Layer 3, 3.5, and 4 of the Purdue model for the VPP, and led the integration design for the replacement SCADA system.",
            "Led an initiative to improve chain monitoring and reduce critical incidents.",
            "Coached and mentored developers and automation engineers."
          ]
        },
        {
          title: "Technical Lead, via Capgemini",
          technologies: [],
          start: "Jan 2024",
          end: "Aug 2024",
          description: [
            "Built a high-throughput system that combined live telemetry and schedules to calculate how energy assets should respond to grid demand.",
            "Fed those calculations into the system that dispatched setpoints to the assets.",
            "Spoke at GOTO Amsterdam about the VPP."
          ]
        },
        {
          title: "Senior Software Engineer, via Capgemini",
          technologies: [],
          start: "Mar 2022",
          end: "Jan 2024",
          description: [
            "Helped build the platform for onboarding energy assets, and integrated the schedules used to steer them.",
            "Joined the VPP core team to develop the calculations behind real-time asset control."
          ]
        }
      ]
    },
    {
      company: "Capgemini",
      link: "https://www.capgemini.com",
      about: "Global technology consultancy. I was placed with Eneco for the whole of my time there; that work is listed above.",
      badges: ["Utrecht, The Netherlands"],
      positions: [
        {
          title: "Managing Consultant",
          technologies: [],
          start: "Mar 2022",
          end: "Aug 2024",
          description: [
            "Improved the interview process for Capgemini and led an initiative to help with the recruitment of South African developers."
          ]
        }
      ]
    },
    {
      company: "Derivco",
      link: "https://derivco.co.za",
      badges: ["Durban, South Africa"],
      about: "Derivco is a leading provider of online gaming solutions, including sports betting, casino, and poker around the world.",
      positions: [
        {
          title: "Senior Software Engineer | Technical Lead",
          technologies: ["C#", "Angular", "TypeScript", "Azure", "Kafka", "RabbitMQ", "GraphQL", "SQL"],
          start: "Oct 2019",
          end: "Mar 2022",
          description: [
            "Designed and developed the new online casino lobby product to address performance issues and improve the user experience.",
            "Added a BFF API to handle integrating with multiple backend systems, and added caching.",
            "Moved the lobby to Angular and introduced lazy loading.",
            "Designed a translation solution for banking to reduce testing times.",
            "Set up Azure CICD pipelines for the lobby.",
            "Led an initiative to implement LaunchDarkly feature flags to reduce production incidents.",
            "Coached and mentored developers and automation engineers."
          ]
        },
        {
          title: "Developer Level 2",
          technologies: ["C#", "Angular", "TypeScript", "Azure", "RabbitMQ", "SQL"],
          start: "Nov 2017",
          end: "Oct 2019",
          description: [
            "Developed an integration for our Octopus builds that used the Swagger documentation to create and publish an NPM package to speed up integrations between teams.",
            "Developed software used to simulate a game being played to test the math models for games. This ensured regulatory compliance and sped up time to market.",
            "Took over the development of the new casino lobby."
          ]
        },
        {
          title: "Developer Level 1",
          technologies: ["C#", "Angular", "TypeScript", "Azure", "RabbitMQ", "SQL"],
          start: "Nov 2016",
          end: "Nov 2017",
          description: [
            "Developed a mobile application to find and book meeting rooms for a Durban office of over 2,000 people. It won the Tesla Innovation Award.",
            "Developed a platform used in the provisioning of Virtual Machines, reducing the time taken from 4-6 hours to 30 minutes.",
            "Spoke at a Derivco conference about building a mobile application with the Ionic Framework."
          ]
        },
        {
          title: "Junior Developer",
          technologies: ["C#", "Angular", "TypeScript", "Azure", "RabbitMQ", "SQL"],
          start: "Oct 2015",
          end: "Nov 2016",
          description: [
            "Managed incident and ticket management software used internally.",
            "Upgraded legacy software to .NET Framework 4.6.2."
          ]
        }
      ]
    },
    {
      company: "CompRSA",
      link: "https://www.comprsa.com",
      badges: ["Port Elizabeth, South Africa"],
      about: "A software house in Port Elizabeth, where I started my career.",
      positions: [
        {
          title: "Junior Software Engineer",
          technologies: ["C#", "JavaScript", "KnockoutJS", "SQL"],
          start: "Feb 2014",
          end: "Oct 2015",
          description: [
            "Helped develop a platform used to manage charitable donations in money and time for tax benefits.",
            "Created a monitoring solution using New Relic to monitor customer websites."
          ]
        }
      ]
    },
  ],
  interests: [
    "Software Architecture",
    "Blockchain",
    "Performance Optimization",
    "Mentoring",
    "Golf",
    "Music",
    "Guitar",
    "Finance",
    "Animals",
    "Travel",
  ],
  achievements: [
    {
      title: "Speaker @ GoTo Amsterdam",
      date: "June 2024",
      description: "Spark Your Imagination, Eneco’s Virtual Power Plant.",
    },
    {
      title: "Speaker @ Derivco Hackathon",
      date: "Sep 2018",
      description: "Developing a Mobile Application Using the Ionic Framework.",
    },
    {
      title: "Tesla Innovation Award",
      date: "2017",
      description: "Awarded at Derivco for developing a mobile application that was used to book, manage, and locate meeting rooms for a company of over 2000 people.",
    },
  ],
  projects: [
    {
      title: "Jarvis",
      techStack: ["Swift", "SwiftUI", "macOS", "Claude Code", "Obsidian"],
      description:
        "A macOS Dock replacement with a capture box that hands notes and questions to Claude Code running in an Obsidian vault, and drafts follow-ups after meetings.",
      link: {
        label: "Jarvis",
        href: "https://github.com/wezzcoetzee/jarvis",
      },
    },
    {
      title: "Notchivity",
      techStack: ["Swift", "SwiftUI", "macOS", "GitHub CLI"],
      description:
        "A notch app showing Claude, Codex and Grok usage across every signed-in account, alongside the status of your open pull requests.",
      link: {
        label: "Notchivity",
        href: "https://github.com/wezzcoetzee/notchivity",
      },
    },
    {
      title: "Hearsay",
      techStack: ["Swift", "macOS", "WhisperKit", "Obsidian"],
      description:
        "A menu bar app that detects Slack, Teams and Meet calls, records only with consent, transcribes on-device with WhisperKit, and writes the notes to Obsidian.",
      link: {
        label: "Hearsay",
        href: "https://github.com/wezzcoetzee/hearsay",
      },
    },
    {
      title: "Hoarder",
      techStack: ["Swift", "SwiftUI", "macOS", "Docker"],
      description:
        "A menu bar app that watches free disk space across your machines and cleans up what agent coding leaves behind: worktrees, node_modules, Docker and package caches.",
      link: {
        label: "Hoarder",
        href: "https://github.com/wezzcoetzee/hoarder",
      },
    },
    {
      title: "PrivacyPods",
      techStack: ["Swift", "macOS", "AirPods", "CoreMotion"],
      description:
        "Uses AirPods head tracking to blur the screens you are not looking at, and locks the Mac when you walk away.",
      link: {
        label: "PrivacyPods",
        href: "https://github.com/wezzcoetzee/privacypods",
      },
    },
    {
      title: "AgentVault",
      techStack: ["TypeScript", "Swift", "MCP", "Playwright", "Docker"],
      description:
        "A self-hosted credential broker that lets an AI agent sign in to sites with Touch ID or chat approval, while a sandboxed browser types the password so the agent never sees it.",
      link: {
        label: "AgentVault",
        href: "https://github.com/wezzcoetzee/hermes-password-manager",
      },
    },
    {
      title: "Hyperdash",
      techStack: ["Swift", "SwiftUI", "iOS", "WidgetKit", "Hyperliquid"],
      description:
        "A native iOS app for monitoring and trading Hyperliquid wallets, with home screen widgets and every trade gated by Face ID.",
      link: {
        label: "Hyperdash",
        href: "https://github.com/wezzcoetzee/hyperdash",
      },
    },
    {
      title: "SnipSnapp",
      techStack: ["TypeScript", "React", "Vite", "Chrome Extension", "Tailwind CSS"],
      description:
        "A Chrome extension that extracts web pages as clean, token-efficient Markdown for pasting into AI agents and LLMs.",
      link: {
        label: "SnipSnapp",
        href: "https://github.com/wezzcoetzee/snipsnapp",
      },
    },
    {
      title: "TradingView MCP Bridge",
      techStack: ["TypeScript", "MCP", "Chrome DevTools Protocol", "Claude Code"],
      description:
        "A Model Context Protocol bridge connecting Claude Code to the TradingView Desktop app for local, AI-assisted chart analysis and Pine Script development.",
      link: {
        label: "TradingView MCP Bridge",
        href: "https://github.com/wezzcoetzee/tradingview-mcp",
      },
    },
    {
      title: "Hyperliquid CLI",
      techStack: ["TypeScript", "Node.js", "Hyperliquid", "CLI"],
      description:
        "A scriptable command-line interface for trading perps on the Hyperliquid exchange directly from the terminal.",
      link: {
        label: "Hyperliquid CLI",
        href: "https://github.com/wezzcoetzee/hyperliquid-cli",
      },
    },
    {
      title: "GRVT TypeScript SDK",
      techStack: ["TypeScript", "Deno", "Node.js", "WebSocket", "EIP-712"],
      description:
        "A Deno-first, NPM-compatible TypeScript SDK for the GRVT Exchange, with a CCXT-style client and real-time WebSocket market data.",
      link: {
        label: "GRVT SDK",
        href: "https://github.com/wezzcoetzee/grvt",
      },
    },
    {
      title: "Claude Code Config",
      techStack: ["Claude Code", "Python", "MCP", "Skills"],
      description:
        "A curated, shareable Claude Code setup bundling rules, hooks, agents, skills, and slash commands for a productive AI coding workflow.",
      link: {
        label: "Claude Code Config",
        href: "https://github.com/wezzcoetzee/claude-code-config",
      },
    },
    {
      title: "Trading Lab",
      techStack: ["TypeScript", "Next.js", "React", "Tailwind CSS"],
      description:
        "Data-driven trading signals that backtest trend, capital efficiency, and risk protection to remove guesswork from momentum trading.",
      link: {
        label: "Trading Lab",
        href: "https://github.com/wezzcoetzee/tradinglab",
      },
    },
    {
      title: "Hyperliquid Trading Bots",
      techStack: ["TypeScript", "Next.js", "Hyperliquid", "PostgreSQL", "Docker"],
      description:
        "Three automated bots for Hyperliquid: copy trading configured wallets, smart DCA that sizes BTC buys by market conditions, and moving-average crossovers with ATR trailing stops.",
      link: {
        label: "Hyperliquid Trading Bots",
        href: "https://github.com/wezzcoetzee?tab=repositories&q=bot",
      },
    },
    {
      title: "Solidity Tips and Tricks",
      techStack: ["Solidity", "Hardhat", "Smart Contracts", "Web3"],
      description:
        "An article sharing practical tips from the Solidity development journey, covering debugging, pragma locking, and nested mappings.",
      link: {
        label: "Read Article",
        href: "https://coinsbench.com/solidity-tips-and-trick-5201d08ce49f",
      },
    },
    {
      title: "WETH Permit Exploit",
      techStack: ["Solidity", "Foundry", "Security Research", "DeFi"],
      description:
        "A security research project demonstrating how WETH's missing permit function can be exploited to bypass authentication and transfer funds.",
      link: {
        label: "WETH Permit Exploit",
        href: "https://github.com/wezzcoetzee/weth-permit-exploit",
      },
    },
    {
      title: "BETH Stack",
      techStack: ["Bun", "Elysia", "Turso", "HTMX", "TypeScript", "Drizzle"],
      description:
        "An opinionated hypermedia-driven web framework combining Bun, Elysia, Turso, and HTMX for fast, type-safe, simple web apps.",
      link: {
        label: "BETH Stack",
        href: "https://github.com/wezzcoetzee/beth-stack",
      },
    },
    {
      title: "Occasional Writer",
      techStack: ["Writing"],
      description: "I occasionally write about software development and other topics on Medium.com.",
      link: {
        label: "medium.com",
        href: "https://medium.com/@wezzcoetzee",
      },
    },
    {
      title: "Solana DCA Bot",
      techStack: ["TypeScript", "NestJS", "Solana", "Bun"],
      description:
        "A bot that automates the process of buying a small amount of BTC on a regular basis.",
      link: {
        label: "Solana DCA Bot",
        href: "https://github.com/wezzcoetzee/solana-dca-bot",
      },
    },
    {
      title: "Email Verification",
      techStack: ["Go"],
      description:
        "A tool that verifies whether email addresses exist, at scale.",
      link: {
        label: "Email Verification",
        href: "https://github.com/wezzcoetzee/email-verification",
      },
    },
    {
      title: "GMoney",
      techStack: ["React Native", "Android Studio", "XCode", "XState"],
      description:
        "A mobile banking application that aims to bring banking to the unbanked in Africa.",
    },
    {
      title: "Bobtail",
      techStack: ["Angular", "Azure", "C#", "NgRX", "SQL", "TypeScript"],
      description:
        "An application for Bobtail dog food, where users can upload their purchases and claim insurance payouts.",
    },
    {
      title: "Ultra Pet",
      techStack: ["Angular", "Azure", "C#", "NgRX", "SQL", "TypeScript"],
      description:
        "An application for Ultra Pet pet food, where users can upload their purchases to qualify for insurance benefits.",
      link: {
        label: "ultra-pet.co.za",
        href: "https://portal.ultra-pet.co.za",
      },
    },
    {
      title: "Yapper",
      techStack: ["Angular", "Azure", "C#", "NgRX", "SQL", "TypeScript"],
      description:
        "A social application used to track your dog's habits and share them with the community.",
    },
  ],
} as const;
