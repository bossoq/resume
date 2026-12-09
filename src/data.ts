export const fullVersionLink = "https://resume.bossoq.live";
export const sourceLink = "https://github.com/bossoq/resume";
export const ogImageUrl = "https://resume.bossoq.live/screenshot.jpg";

export const introData = {
  name: "Kittipos Wajakajornrit",
  nickname: "Pos",
  phone: "",
  email: "kwajakajornrit@gmail.com",
  github: "bossoq",
  linkedin: "kittiposw",
  location: "Bangkok, Thailand",
  website: "bossoq.live",
};

export const technologies = [
  {
    section: "Languages:",
    details:
      "Rust (strong), Python (strong), SQL (strong), TypeScript/JavaScript, C++ (ESP32), VBA/Macro",
  },
  {
    section: "Frameworks:",
    details:
      "Axum, Tokio, SQLx, SvelteKit, TailwindCSS, ReactJS, NextJS, Prisma, Pandas, Numpy",
  },
  {
    section: "Tools:",
    details:
      "Git, Docker, PostgreSQL, Redis, GitHub Actions, Cloudflare, Vercel, Proxmox, Linux",
  },
  {
    section: "Typing:",
    details: "English: 90 wpm (QWERTY); Thai: 60 wpm (Manoonchai)",
  },
];

export const educations = [
  {
    head: "M.Sci. in Financial Management",
    details: "Thammasat University, TH. 2016-2017 (GPA 3.63)",
  },
  {
    head: "B.Acc. (Second-class Honors)",
    details: "Thammasat University, TH. 2012-2016 (GPA 3.35)",
  },
];

export const workExperiences = [
  {
    position: "Operations Support Lead",
    company: "Kasikorn Line",
    url: "https://www.linebk.com/",
    years: ["Dec 2021", "current"],
    details: [
      "Lead operations support: production deployments, standby support for users, and UAT with business teams",
      "Perform financial reconciliation and prepare regulatory reports for the Bank of Thailand (BOT) and National Credit Bureau (NCB)",
      "Built a telesales call-center platform with real-time lead dispatch, campaign scripting and live supervisor dashboards using Rust (Axum), SvelteKit, PostgreSQL and Redis",
      "Built an interface spec tool to version and export database interface specs as PDF/Excel using SvelteKit",
      "Develop and maintain programs for internal reporting teams and keep system applications up to date",
    ],
  },
  {
    position: "Consultant",
    company: "Baker Tilly (Thailand)",
    url: "https://bakertilly.co.th/",
    years: ["Nov 2018", "Nov 2021"],
    details: [
      "Perform Financial Projection to support Transaction Advisory Services, Independent Financial Advisor Reports and Feasibility Studies",
      "Perform Quantification Reports to support in international arbitrations",
      "Analyze NPL portfolios to quantify reasonable values for various sellers",
      "Perform Rehabilitation Plan for steel industry company",
      "Perform Cash Flow Monitoring for companies under restructuring or rescheduling plan",
    ],
  },
  {
    position: "Senior Auditor Assistant",
    company: "EY (Thailand)",
    url: "https://www.ey.com/en_th/",
    years: ["2017", "Oct 2018"],
    details: [
      "Contribute audit procedures and work paper for financial related accounts",
      "Understand client's business thoroughly to develop effective system and document flowcharts",
      "Develop macro-enabled work paper to streamline work process and time",
    ],
  },
];

export const projects = [
  {
    name: "Supapanya",
    details:
      "Tutoring school platform with CMS, HLS video-on-demand and online classrooms using SvelteKit",
    url: "supapanya.com",
  },
  {
    name: "Ads Monitor",
    details:
      "Rust dashboard monitoring ads and custom audiences across OpenAI, Meta, Google, TikTok and LINE",
    url: "github.com/picturous/ads-monitor",
  },
  {
    name: "AutoHLS",
    details:
      "Converts recordings to adaptive HLS with ffmpeg + NVENC (TypeScript)",
    url: "github.com/bossoq/auto-convert-to-hls",
  },
  {
    name: "Mhi2MQTT",
    details:
      "ESP32 firmware to control Mitsubishi Heavy Industries A/C from Home Assistant",
    url: "github.com/bossoq/mhi2MQTT",
  },
  {
    name: "gwm2MQTT",
    details:
      "Rust bridge from GWM vehicle telemetry and commands to Home Assistant",
    url: "github.com/bossoq/gwm2MQTT",
  },
  {
    name: "ODD แ OUT",
    details:
      "Web game to find แ among เ (Odd one out) using SvelteKit, TailwindCSS and KonvaJS",
    url: "odd-aer-out.bossoq.live",
  },
  {
    name: "Siew Word",
    details:
      "Siew Word generator using NLP & machine learning (Python) with a ReactJS front-end",
    url: "siewword.bossoq.live",
  },
  {
    name: "Market Return Statistics",
    details:
      "SET Market Return & Government Bond Yield Calculator using ReactJS",
    url: "mktreturn.bossoq.live",
  },
];

export const courses = [
  {
    type: "certificate",
    name: "Azure Data Fundamentals",
    from: "Microsoft",
    url: "www.credly.com/badges/316d1cfc-403a-478f-9ab5-e8cbf304edf9",
  },
  {
    type: "training",
    name: "Azure Fundamentals & Data Fundamentals",
    from: "Microsoft Azure Virtual Training",
  },
  {
    type: "certificate",
    name: "Financial Advisor Certificate",
    from: "ASCO",
  },
  {
    type: "certificate",
    name: "SQL for Data Science",
    from: "Coursera",
    url: "www.coursera.org/account/accomplishments/verify/6A36GQYMKSCZ",
  },
  {
    type: "certificate",
    name: "Excel Skills for Business",
    from: "Coursera",
    url: "www.coursera.org/account/accomplishments/specialization/6HJ5EKEB4KMT",
  },
  {
    type: "certificate",
    name: "Data Science Bootcamp",
    from: "Datarockie",
    url: "badgr.com/public/assertions/YytKMHL2RUG1HNCc9aFRww",
  },
];

export const activities = [
  {
    prize: "Semi-final participant",
    name: "Young Financial Start 2016",
    details: [
      "25-finalist from SET Investment Start: Develop and present investment plan including stock valuation, portfolio optimization and economic analysis",
      "25-finalist from Muang Thai Life Assurance: Optimize policies in customer's portfolio given specific needs and barriers",
      "50-finalist from TFEX: Succeed in Single License and Derivative License examinations",
    ],
  },
  {
    prize: "First Prize Winner and Creative Award",
    name: "DSG Marketing Plan Contest 2015",
    details: [
      "Develop marketing plan for Certainty, adult diapers, to take on The Digital Era",
    ],
  },
];
