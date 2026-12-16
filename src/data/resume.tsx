// All site text lives here. The wording comes from ~/personal-site/CONTENT.md, so change it
// there first and copy the change in.
import { Icons } from "@/components/icons";
import { FileTextIcon, HomeIcon } from "lucide-react";

export type Skill = { name: string };

export type SkillGroup = { group: string; items: Skill[] };

export type WorkEntry = {
  company: string;
  href: string;
  title: string;
  logoUrl: string;
  initials: string;
  start: string;
  end: string;
  bullets: string[];
  // Optional YouTube video, shown as a preview that plays in place when clicked.
  video?: { youtubeId: string; title: string; thumbnail: string };
};

export type ProjectLink = { type: string; href: string; icon: React.ReactNode };

export type Project = {
  title: string;
  href?: string;
  description: string;
  technologies: string[];
  links: ProjectLink[];
  // A short note shown as a plain badge, such as a code release that is still pending.
  status?: string;
  image?: string;
  video?: string;
};

export type Publication = {
  title: string;
  authors: string[];
  // Index into authors of Kyle's own name, shown in bold.
  self: number;
  venue: string;
  year: string;
  links: { title: string; href: string; icon: React.ReactNode }[];
};

const skills: SkillGroup[] = [
  {
    group: "Physics and simulation",
    items: [
      { name: "Rigid and deformable dynamics" },
      { name: "Contact modeling" },
      { name: "Constraint solvers" },
      { name: "Sim2real validation" },
      { name: "Distributed real-time simulation" },
      { name: "Project Chrono" },
      { name: "MuJoCo" },
      { name: "Isaac" },
    ],
  },
  {
    group: "Robotics and controls",
    items: [
      { name: "ROS 2" },
      { name: "Model predictive control (acados, CasADi)" },
      { name: "Trajectory optimization" },
      { name: "Path planning" },
      { name: "Teleoperation" },
      { name: "Simulink" },
      { name: "RoadRunner" },
    ],
  },
  {
    group: "Machine learning",
    items: [{ name: "PyTorch" }, { name: "RSL-RL" }, { name: "Stable-Baselines3" }],
  },
  {
    group: "Languages",
    items: [
      { name: "C++" },
      { name: "Python" },
      { name: "C" },
      { name: "Swift" },
      { name: "Java" },
      { name: "C#" },
      { name: "MATLAB" },
      { name: "TypeScript" },
      { name: "SQL" },
    ],
  },
  {
    group: "Software and cloud",
    items: [
      { name: "Spring Boot" },
      { name: ".NET 8" },
      { name: "Django" },
      { name: "AWS" },
      { name: "Terraform" },
      { name: "Docker" },
      { name: "GitHub Actions" },
      { name: "GitLab CI" },
    ],
  },
  {
    group: "Certifications",
    items: [{ name: "CompTIA Security+" }, { name: "AWS Certified Cloud Practitioner" }],
  },
];

const work: WorkEntry[] = [
  {
    company: "Tesla Optimus",
    href: "https://www.tesla.com/AI",
    title: "Robotics System Design Architecture Engineer",
    logoUrl: "/logos/tesla.png",
    initials: "T",
    start: "Starting Jan 2027",
    end: "",
    bullets: [],
  },
  {
    company: "Tesla Optimus",
    href: "https://www.tesla.com/AI",
    title: "Robotics Intern, Physics Engine Development",
    logoUrl: "/logos/tesla.png",
    initials: "T",
    start: "May 2026",
    end: "Sep 2026",
    bullets: [
      "Accelerated the physics engine and integrated it with the training stack.",
      "Worked on sim2real and built CI/CD for the engine.",
    ],
  },
  {
    company: "UW-Madison Simulation-Based Engineering Lab",
    href: "https://sbel.wisc.edu",
    title: "Undergraduate Research Assistant (advisor: Prof. Dan Negrut)",
    logoUrl: "/logos/sbel.png",
    initials: "SB",
    start: "Sep 2025",
    end: "Present",
    bullets: [
      "Lead Chrono::HIL, the open-source human-in-the-loop driving simulator used for teleoperation and human-factors studies.",
      "Maintain SynChrono, Chrono's real-time multi-agent distributed simulation module.",
      "Off-road control on deformable soil: a neural tire-force surrogate inside a nonlinear MPC cut crosstrack error 62% against a Pacejka baseline, running at 100 Hz.",
      "Quadruped locomotion on granular terrain with neural reduced-dynamics models.",
      "Wrote the Metal ray-tracing backend for Chrono::Sensor, merged upstream.",
    ],
  },
  {
    company: "Wisconsin Autonomous",
    href: "https://wisconsinautonomous.com",
    title: "Technical Advisor, UW-Madison student autonomous-vehicle team",
    logoUrl: "/logos/wa.png",
    initials: "WA",
    start: "Oct 2023",
    end: "Present",
    bullets: [
      "SAE AutoDrive Challenge II: placed 2nd of 10 North American teams in Years 4 and 5.",
      "Joined in Oct 2023 as a controls software engineer and built an A* path-planning ROS 2 service in C++ on HD-map data.",
      "As controls lead from 2024 to 2025, led the software-in-the-loop simulation and test suite in Simulink and RoadRunner: a 14-DOF vehicle dynamics model, GPS, IMU and wheel-encoder models, and fault injection, validated against field data.",
      "Moved the low-level controller from PID to model predictive control (acados, CasADi) under hard real-time limits, improving tracking and ride quality on the vehicle.",
      "Carried the autonomy stack onto a 2023 Chevrolet Bolt EUV for closed-course testing at Mcity, and built a Docker and GitHub Actions pipeline that runs every RoadRunner scenario against the ROS 2 stack and publishes the metrics to Grafana.",
      "EcoCAR Innovation Challenge (2026 to present): building the simulation platform and advising on trajectory optimization and tracking, automated parking, adaptive cruise control and lane keeping.",
    ],
    video: {
      youtubeId: "buRxjcsR3aQ",
      title: "Wisconsin Autonomous AV 2025",
      thumbnail: "/projects/wa_av_2025.webp",
    },
  },
  {
    company: "DecisionPoint Corporation",
    href: "https://decisionpointcorp.com",
    title: "Software Developer",
    logoUrl: "/logos/decisionpoint.png",
    initials: "DP",
    start: "Sep 2025",
    end: "May 2026",
    bullets: [
      "Developed and maintained the DoD's Transportation Geospatial Information System (TGIS), the enterprise GIS platform ARTRANS uses for surface-transportation visibility and analysis.",
      "Led its modernization to .NET 8 and Java, EF Core and containerized deployment, which also closed security vulnerabilities in the legacy API.",
      "Led the single sign-on migration from IdentityServer to OpenIddict.",
    ],
  },
  {
    company: "Kairos Power",
    href: "https://kairospower.com",
    title: "Software Engineering Intern",
    logoUrl: "/logos/kairos.png",
    initials: "KP",
    start: "Jun 2025",
    end: "Sep 2025",
    bullets: [
      "Launched a full-stack Django platform for storing and analyzing materials-science data, adopted by two engineering teams and saving hundreds of projected hours of manual processing.",
      "Built ETL pipelines that parse, validate and normalize data from DOCX and PDF lab reports.",
      "Protected data integrity with record and schema versioning, change-approval workflows, RBAC and SSO, multi-AZ deployment and automated backups.",
      "Owned the infrastructure and deployment automation with Terraform and GitHub Actions on AWS.",
    ],
  },
  {
    company: "DecisionPoint Corporation",
    href: "https://decisionpointcorp.com",
    title: "Software Development Co-op",
    logoUrl: "/logos/decisionpoint.png",
    initials: "DP",
    start: "Oct 2023",
    end: "May 2025",
    bullets: [
      "Built a high-availability Spring Boot API secured with mTLS, handling thousands of requests a day with strict data validation.",
      "Wrote GitLab CI/CD pipeline templates that automate build, test and deployment, saving hundreds of engineering hours a year.",
      "Built a parallelized Selenium Grid end-to-end test suite, cutting test time by more than 75%.",
      "Added a de-duplication and caching layer that cut the report service's external API calls from over 1,000 a day to under 200.",
      "Built interactive dashboards for user management.",
    ],
  },
  {
    company: "Superlative Technologies",
    href: "https://www.suprtek.com",
    title: "Software Development Intern",
    logoUrl: "/logos/suprtek.png",
    initials: "ST",
    start: "May 2023",
    end: "Aug 2023",
    bullets: [
      "Migrated a legacy .NET Framework report service to Spring Boot with extensive unit tests. It serves thousands of reports a month.",
      "Audited and fixed hundreds of security issues flagged by code analyzers.",
    ],
  },
];

const researchProjects: Project[] = [
  {
    title: "Off-road autonomy on deformable terrain",
    href: "https://github.com/ksha23/acmd-offroad-control",
    description:
      "Control for a military truck on clay and sand in Chrono. A neural tire-force model inside a 100 Hz nonlinear MPC cut crosstrack error 62% against a Pacejka baseline. An online terrain estimator reads soil properties from the IMU and wheel encoders alone.",
    technologies: ["Chrono", "MPC", "acados", "Terramechanics", "Teleoperation"],
    links: [
      {
        type: "Code",
        href: "https://github.com/ksha23/acmd-offroad-control",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/projects/offroad_poster.webp",
    video: "/projects/offroad_drive.mp4",
  },
  {
    title: "Quadruped on granular terrain with learned reduced dynamics",
    href: "https://github.com/uwsbel/sbel-reproducibility/tree/master/2026/Zhang-IEEEAccess-ContactNRD",
    description:
      "A Unitree Go2 walking on sand simulated in Chrono. Fine-tuning its policy inside a learned reduced model of the terrain improved velocity tracking when checked back in the full simulation. Part of the paper under review listed below.",
    technologies: ["PyTorch", "Chrono SPH", "Reinforcement learning", "Unitree Go2"],
    links: [
      {
        type: "arXiv",
        href: "https://arxiv.org/abs/2612.21354",
        icon: <FileTextIcon className="size-3" />,
      },
      {
        type: "Reproducibility",
        href: "https://github.com/uwsbel/sbel-reproducibility/tree/master/2026/Zhang-IEEEAccess-ContactNRD",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/projects/go2_sand.webp",
  },
  {
    // The repository (uwsbel/NRD) is private until release, so the card links only the paper.
    title: "NRD: a framework for neural reduced dynamics models",
    description:
      "Fit a neural reduced dynamics (NRD) model to data from a full simulator, train policies inside it across thousands of parallel environments, and check them back in the full simulation. I built it to run the NRD studies, from off-road vehicles to humanoids, on one codebase. It accompanies the paper under review listed below.",
    technologies: ["PyTorch", "Reinforcement learning", "Chrono", "MuJoCo"],
    links: [
      {
        type: "arXiv",
        href: "https://arxiv.org/abs/2612.21354",
        icon: <FileTextIcon className="size-3" />,
      },
    ],
    status: "Code to be released",
    image: "/projects/nrd_preview.webp",
  },
  {
    title: "Metal ray tracing for Chrono::Sensor",
    href: "https://github.com/projectchrono/chrono/pull/818",
    description:
      "A Metal backend so Chrono's camera, lidar and radar sensors run on Apple GPUs. A cross-backend comparison suite I built along the way also found an upstream field-of-view bug in the OptiX backend. Merged into Project Chrono.",
    technologies: ["C++", "Metal", "Ray tracing", "GPU"],
    links: [
      {
        type: "Pull request",
        href: "https://github.com/projectchrono/chrono/pull/818",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/projects/metal_render.webp",
  },
  {
    title: "Chrono::HIL and SynChrono",
    href: "https://projectchrono.org",
    description:
      "A human-in-the-loop driving simulator for teleoperation and human-factors studies, and the distributed module that keeps many simulated vehicles in sync across machines. I lead the first and maintain the second, including a network-latency model for remote driving.",
    technologies: ["C++", "Real-time simulation", "ROS 2", "Networking"],
    links: [
      {
        type: "Project Chrono",
        href: "https://projectchrono.org",
        icon: <Icons.globe className="size-3" />,
      },
    ],
    image: "/projects/hil_driver_view.webp",
  },
  {
    title: "Drivable PyChrono scenes: Mcity and Columbus Speedway",
    href: "https://github.com/ksha23/chrono-mcity",
    description:
      "The Mcity test facility and a real oval track as drivable PyChrono scenes. One script on stock PyChrono that downloads its own assets.",
    technologies: ["Python", "PyChrono", "Perception testing"],
    links: [
      {
        type: "Mcity",
        href: "https://github.com/ksha23/chrono-mcity",
        icon: <Icons.github className="size-3" />,
      },
      {
        type: "Speedway",
        href: "https://github.com/ksha23/chrono-columbus-speedway",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/projects/mcity.webp",
  },
];

const sideProjects: Project[] = [
  {
    title: "HomePad",
    href: "https://github.com/ksha23/homepad",
    description:
      "Turns an iPad into an always-on home display with HomeKit and Home Assistant controls.",
    technologies: ["Swift", "iPadOS", "Home Assistant"],
    links: [
      {
        type: "Code",
        href: "https://github.com/ksha23/homepad",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/projects/homepad.webp",
  },
  {
    title: "Fan tracker",
    href: "https://github.com/ksha23/fan-tracker",
    description: "Points an ordinary smart fan at you using a presence sensor.",
    technologies: ["Home Assistant", "Sensors"],
    links: [
      {
        type: "Code",
        href: "https://github.com/ksha23/fan-tracker",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/projects/fan_tracker.gif",
  },
  {
    title: "preroll",
    href: "https://github.com/ksha23/preroll",
    description:
      "A macOS menu bar app that cuts AirPlay output latency from about 2 s to about 350 ms on macOS 26 and earlier.",
    technologies: ["Swift", "macOS", "Audio"],
    links: [
      {
        type: "Code",
        href: "https://github.com/ksha23/preroll",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/projects/preroll_latency.webp",
  },
  {
    title: "tuxplay",
    href: "https://github.com/ksha23/tuxplay",
    description:
      "Use AirPlay 2 speakers, including HomePod stereo pairs, as normal Linux audio outputs.",
    technologies: ["Linux", "PipeWire", "Audio"],
    links: [
      {
        type: "Code",
        href: "https://github.com/ksha23/tuxplay",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/projects/tuxplay_speakers.webp",
  },
  {
    title: "LuxBridge",
    href: "https://github.com/ksha23/luxbridge",
    description:
      "Sets an external monitor's brightness over DDC from Home Assistant or the Mac's light sensor.",
    technologies: ["Swift", "macOS"],
    links: [
      {
        type: "Code",
        href: "https://github.com/ksha23/luxbridge",
        icon: <Icons.github className="size-3" />,
      },
    ],
    image: "/projects/luxbridge_curve.webp",
  },
];

const publications: Publication[] = [
  {
    title: "Contact-Aware Neural Reduced Dynamics for Robot Policy Learning",
    authors: ["H. Zhang", "H. Wang", "K. A. Sha", "H. Wang", "Y. Zang", "D. Negrut"],
    self: 2,
    venue: "Under review at IEEE Access",
    year: "2026",
    links: [
      {
        title: "arXiv",
        href: "https://arxiv.org/abs/2612.21354",
        icon: <FileTextIcon className="h-3 w-3" />,
      },
      {
        title: "Reproducibility",
        href: "https://github.com/uwsbel/sbel-reproducibility/tree/master/2026/Zhang-IEEEAccess-ContactNRD",
        icon: <Icons.github className="h-3 w-3" />,
      },
    ],
  },
  {
    title: "Terrain-Aware, Latency-Robust Control for Off-Road Autonomy and Teleoperation",
    authors: ["K. Sha", "Z. Zhou", "R. Serban", "D. Negrut"],
    self: 0,
    venue: "12th Asian Conference on Multibody Dynamics (ACMD), Okinawa, Japan",
    year: "2026",
    links: [
      {
        title: "Code",
        href: "https://github.com/ksha23/acmd-offroad-control",
        icon: <Icons.github className="h-3 w-3" />,
      },
      {
        title: "Reproducibility",
        href: "https://github.com/uwsbel/sbel-reproducibility/tree/master/2026/Sha-ACMD-OffroadControl",
        icon: <Icons.github className="h-3 w-3" />,
      },
    ],
  },
  {
    title:
      "WAutoSim: An Open-Source Multibody Virtual Proving Ground for Unmodified Production ROS 2 Autonomy Stacks",
    authors: ["P. Chen", "K. Sharan", "K. Sha", "R. Murphy", "G. Bower", "R. Serban", "D. Negrut"],
    self: 2,
    venue: "12th Asian Conference on Multibody Dynamics (ACMD), Okinawa, Japan",
    year: "2026",
    links: [],
  },
  {
    title:
      "Evaluating a Delay-Compensated Shared-Control System in High- and Low-Speed Remote Car-Following",
    authors: ["X. Ma", "A. D. McDonald", "K. A. Sha", "H. Zhang", "X. Xu", "D. Negrut"],
    self: 2,
    venue: "Manuscript",
    year: "2026",
    links: [],
  },
];

export const DATA = {
  name: "Kyle Sha",
  initials: "KS",
  url: "https://ksha23.github.io",
  location: "Madison, WI",
  description:
    "Physics simulation for robots and vehicles. Incoming engineer on the Tesla Optimus physics engine team.",
  summary: `I am finishing a B.S. in Computer Sciences and Mathematics at UW-Madison in December 2026. In January I join the physics engine team for Tesla Optimus, where I interned in 2026.

At the [Simulation-Based Engineering Lab](https://sbel.wisc.edu), advised by Prof. Dan Negrut, I work on off-road autonomy over deformable terrain, neural surrogate models for control, and the [Project Chrono](https://projectchrono.org) physics engine. I am also a technical advisor for [Wisconsin Autonomous](https://wisconsinautonomous.com), UW-Madison's student self-driving team, which builds full-stack autonomous vehicles for competitions such as the [SAE AutoDrive Challenge](https://www.autodrivechallenge.com) and the [EcoCAR Innovation Challenge](https://avtcseries.org/about-the-ecocar-innovation-challenge/).

In my free time I enjoy 3D printing and automating things, from my home to the tools I use every day.`,
  avatarUrl: "/avatar.jpg",
  skills,
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/Kyle_Sha_Resume.pdf", icon: FileTextIcon, label: "Resume" },
  ],
  contact: {
    email: "kylesha585@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ksha23",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/kylesha23",
        icon: Icons.linkedin,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:kylesha585@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },
  work,
  education: [
    {
      school: "University of Wisconsin-Madison",
      href: "https://www.wisc.edu",
      degree: "B.S. Computer Sciences and Mathematics",
      logoUrl: "/logos/uw_crest.png",
      start: "Sep 2023",
      end: "Dec 2026",
      coursework:
        "Selected coursework: Numerical Linear Algebra, Optimization, Algorithms, Parallel and Throughput-Optimized Programming, Autonomous Robotics, Reinforcement Learning, Computer Vision, Neural Networks, Matrix Methods in Machine Learning, Modern Algebra.",
    },
  ],
  researchProjects,
  sideProjects,
  publications,
};
