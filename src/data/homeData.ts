export interface HeroActionItem {
  id: string;
  title: string;
  badge?: string;
  description: string;
  href: string;
}

export interface PartnerLogo {
  name: string;
  src: string;
}

export interface AudienceGroup {
  index: string;
  title: string;
  headline: string;
  body: string;
  inlineLink?: { label: string; href: string };
  ctaLabel: string;
  ctaHref: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  quote: string;
  portraitSrc: string;
  roles: string[];
  links: { label: string; href: string }[];
}

export interface GpuListingRow {
  count: string;
  model: string;
  countryFlag: string;
  country: string;
  pricePerHr: string;
  mode: "supply" | "demand";
}

export interface ServicePillar {
  id: "inference" | "compute" | "monetization";
  title: string;
  iconSrc: string;
  points: { index: string; label: string }[];
  ctaLabel: string;
  ctaHref: string;
}

export interface WhyPillar {
  id: string;
  title: string;
  description: string;
  iconSrc?: string;
}

export interface NewsUpdateItem {
  title: string;
  category: string;
  date: string;
  href: string;
  thumbnailSrc: string;
}

export const HERO_CONTENT = {
  headingLine1: "The Open",
  headingLine2: "Access AI Cloud",
  subtext:
    "Hyperbolic unites global compute to provide accessible, affordable, and scalable GPU resources and AI services. Start in seconds, and keep running.",
  actions: [
    {
      id: "inference",
      title: "Run Inference",
      description:
        "Run your favorite AI models with a seamless experience and unbeatable pricing.",
      href: "#",
    },
    {
      id: "compute",
      title: "Access Compute",
      badge: "A100 & H100 available!",
      description:
        "A100 & H100 available! Get GPU access for the lowest price on the market.",
      href: "#",
    },
    {
      id: "supply",
      title: "Provide Compute",
      description:
        "Monetize your idle machines and earn more with flexible payment options.",
      href: "#",
    },
  ] satisfies HeroActionItem[],
};

export const TRUSTED_BY_LOGOS: PartnerLogo[] = [
  { name: "Stanford University", src: "/images/logos/partner-2.png" },
  { name: "NYU", src: "/images/logos/partner-3.png" },
  { name: "UC Berkeley", src: "/images/logos/partner-4.png" },
  { name: "LMSYS Org", src: "/images/logos/lmsys.svg" },
  { name: "UC San Diego", src: "/images/logos/uc-san-diego.svg" },
  { name: "Variant", src: "/images/logos/partner-1.png" },
];

export const WHO_WE_HELP_CONTENT = {
  eyebrow: "Who we help",
  heading:
    "We provide affordable GPU access and inference services for those at the edges of AI",
  groups: [
    {
      index: "01",
      title: "Companies",
      headline:
        "If you are burning money on costly APIs or machine rentals, we can help.",
      body: "Hyperbolic offers a solution to slash these expenses by up to 80% without compromising quality. Moreover, if long-term GPU rental agreements are holding you back, consider subleasing idle machines to Hyperbolic to optimize your savings and flexibility.",
      ctaLabel: "Deploy GPUs",
      ctaHref: "#",
    },
    {
      index: "02",
      title: "Researchers",
      headline:
        "You have a fantastic idea but don’t have access to desired GPUs to test it out.",
      body: "Hyperbolic offers you an enormous range of GPU options to meet your needs with only a fraction of the cost from large cloud providers like AWS. We strive to bring full access to AI and will always guarantee you get the most competitive price on the market.",
      ctaLabel: "Access machines",
      ctaHref: "#",
    },
    {
      index: "03",
      title: "Data Centers",
      headline: "Now you can maximize the earning potential of your idle GPUs.",
      body: "If you're dissatisfied with the returns on your investment or aim to transcend mere paper value, Hyperbolic is your gateway to majorly amplified rewards. Check out our",
      inlineLink: {
        label: "GPU list",
        href: "#",
      },
      ctaLabel: "Let's partner",
      ctaHref: "#",
    },
    {
      index: "04",
      title: "Individuals",
      headline:
        "Gaming doesn't have to be the only way to benefit from your high-performance GPUs.",
      body: "When you’re not gaming, consider turning your GPUs into profit-makers during their downtime. With Hyperbolic, your equipment can generate additional income effortlessly.",
      ctaLabel: "Start earning",
      ctaHref: "#",
    },
  ] satisfies AudienceGroup[],
};

export const WHO_WE_ARE_CONTENT = {
  eyebrow: "Who we are",
  heading: "We are researchers, enterprise builders, and startup leaders",
  body: "Hyperbolic is research-led and expertise-driven when it comes to developing solutions for an equitable and transformative future with AI. We are dedicated to building a world where everyone wins — the future of AI is collaborative.",
  ctaLabel: "About us",
  ctaHref: "/about#team",
};

export const TESTIMONIALS_CONTENT = {
  eyebrow: "What users say",
  heading: "Trusted by the most iconic institutions in the world",
  items: [
    {
      id: "reynold-xin",
      name: "Reynold Xin",
      quote:
        "“Access to compute remains one of the biggest bottlenecks for democratizing AI. Hyperbolic Labs is revolutionizing the AI landscape by making compute more accessible than ever. I’m inspired by the commitment to collaboration and openness and excited to support the vision.”",
      portraitSrc: "/images/testimonials/reynold-xin.avif",
      roles: ["Co-Founder of Databricks", "Advisor to Hyperbolic"],
      links: [
        { label: "LinkedIn", href: "#" },
        { label: "Wikipedia", href: "#" },
      ],
    },
    {
      id: "raluca-popa",
      name: "Prof. Raluca Ada Popa",
      quote:
        "“Verification and confidentiality have been unsolved problems in deployed AI systems. What Hyperbolic is doing to attack these issues is both impressive and exciting, and I’m thrilled to be working with them to bring these novel solutions to life for AI companies and researchers.”",
      portraitSrc: "/images/testimonials/prof-raluca-ada-popa.avif",
      roles: [
        "Professor at UC Berkeley",
        "Co-Director of RISELab and SkyLab",
        "Advisor to Hyperbolic",
      ],
      links: [{ label: "LinkedIn", href: "#" }],
    },
    {
      id: "yi-ma",
      name: "Prof. Yi Ma",
      quote:
        "“Hyperbolic Labs is at the forefront of democratizing AI through open-source innovation, bridging the gap between advanced research and global accessibility. Their work is pivotal in shaping a future where AI tools and resources are as universal and freely accessible as information on the web.”",
      portraitSrc: "/images/testimonials/prof-yi-ma.avif",
      roles: [
        "Head of CS & Chair Professor in AI at HKU",
        "CS Professor at UC Berkeley",
        "Fellow of IEEE, ACM, and SIAM",
        "Advisor to Hyperbolic",
      ],
      links: [{ label: "Wikipedia", href: "#" }],
    },
    {
      id: "xiaolong-wang",
      name: "Prof. Xiaolong Wang",
      quote:
        "“Hyperbolic Labs has been a game-changer for our research at UC San Diego. Their dedication to providing high-performance GPUs enables us to push forward on multiple fronts, and enhances our capacity for innovation, making advanced computing tools readily available for our diverse research needs.”",
      portraitSrc: "/images/testimonials/xiaolong-wang.avif",
      roles: ["Assistant Professor at UC San Diego"],
      links: [{ label: "LinkedIn", href: "#" }],
    },
    {
      id: "lianmin-zheng",
      name: "Lianmin Zheng",
      quote:
        "“Hyperbolic's computing platform has provided robust and reliable support for our Chatbot Arena. We run our FastChat and SGLang applications on this platform to serve state-of-the-art open vision-language models. We are thrilled work with Hyperbolic and leverage their solutions to deliver exceptional user experiences and gather valuable feedback.”",
      portraitSrc: "/images/testimonials/lianmin-zheng.avif",
      roles: ["Co-Creator of LMSYS"],
      links: [{ label: "LinkedIn", href: "#" }],
    },
    {
      id: "bidhan-roy",
      name: "Bidhan Roy",
      quote:
        "“Hyperbolic’s robust decentralized AI services will significantly enhance the scalability and efficiency of our privacy-focused machine learning platform. Our collaboration not only brings us closer to our goal of democratizing access to advanced AI technology but also paves the way for novel applications across a variety of privacy-sensitive sectors.”",
      portraitSrc: "/images/testimonials/bidhan-roy.avif",
      roles: ["Founder and CEO of Bagel"],
      links: [{ label: "LinkedIn", href: "#" }],
    },
  ] satisfies TestimonialItem[],
};

export const GPU_MARKETPLACE_ROWS: GpuListingRow[] = [
  {
    count: "4X",
    model: "RTX 4090",
    countryFlag: "🇪🇸",
    country: "Spain",
    pricePerHr: "$0.45 GPU / hr",
    mode: "supply",
  },
  {
    count: "8X",
    model: "RTX 3090",
    countryFlag: "🇺🇸",
    country: "United States",
    pricePerHr: "$0.24 GPU / hr",
    mode: "supply",
  },
  {
    count: "8X",
    model: "A 100 X",
    countryFlag: "🇺🇸",
    country: "United States",
    pricePerHr: "$0.84 GPU / hr",
    mode: "supply",
  },
  {
    count: "2X",
    model: "H100 PCIe",
    countryFlag: "🇧🇪",
    country: "Belgium",
    pricePerHr: "$1.25 GPU / hr",
    mode: "supply",
  },
  {
    count: "8X",
    model: "H100 SXM",
    countryFlag: "🇺🇸",
    country: "United States",
    pricePerHr: "$1.99 GPU / hr",
    mode: "demand",
  },
  {
    count: "4X",
    model: "A100 80GB",
    countryFlag: "🇩🇪",
    country: "Germany",
    pricePerHr: "$1.15 GPU / hr",
    mode: "demand",
  },
  {
    count: "8X",
    model: "L40S 48GB",
    countryFlag: "🇸🇬",
    country: "Singapore",
    pricePerHr: "$0.79 GPU / hr",
    mode: "demand",
  },
  {
    count: "4X",
    model: "RTX 4090",
    countryFlag: "🇨🇦",
    country: "Canada",
    pricePerHr: "$0.39 GPU / hr",
    mode: "demand",
  },
];

export const SERVICES_CONTENT = {
  eyebrow: "What we provide",
  heading: "Hyperbolic makes building and running AI hyper simple",
  items: [
    {
      id: "inference",
      title: "AI Inference Services",
      iconSrc: "/images/services/icon-inference.svg",
      points: [
        { index: "01", label: "High throughput & low latency" },
        { index: "02", label: "Industry breaking prices" },
        { index: "03", label: "Take back control" },
      ],
      ctaLabel: "Run inference",
      ctaHref: "#",
    },
    {
      id: "compute",
      title: "Scalable GPU Access",
      iconSrc: "/images/services/icon-gpu.svg",
      points: [
        { index: "01", label: "Massive range of GPU options" },
        { index: "02", label: "Pay-as-you-go plans" },
        { index: "03", label: "Lowest prices guaranteed" },
      ],
      ctaLabel: "Access compute",
      ctaHref: "#",
    },
    {
      id: "monetization",
      title: "Compute Monetization",
      iconSrc: "/images/services/icon-monetize.svg",
      points: [
        { index: "01", label: "Support a wide range of GPUs" },
        { index: "02", label: "Monetize your idle machines" },
        { index: "03", label: "Easy to deploy (deploy in 10 secs)" },
      ],
      ctaLabel: "Provide compute",
      ctaHref: "#",
    },
  ] satisfies ServicePillar[],
};

export const WHY_HYPERBOLIC_CONTENT = {
  eyebrow: "Why use Hyperbolic",
  heading: "Compute you can count on",
  pillars: [
    {
      id: "reliable",
      title: "Reliable",
      description:
        "Our network offers high availability with fault-tolerant designs and real-time backups, ensuring uninterrupted service.",
      iconSrc: "/images/why/icon-reliable.svg",
    },
    {
      id: "scalable",
      title: "Scalable",
      description:
        "Designed with growth in mind, the Hyperbolic platform effortlessly scales alongside your application and expanding user base.",
      iconSrc: "/images/why/icon-scalable-circles.svg",
    },
    {
      id: "hardware-agnostic",
      title: "Hardware-agnostic",
      description:
        "Our platform enables any type of GPU to host AI inference endpoints. It's built for inclusivity and performance across various machines.",
      iconSrc: "/images/why/icon-scalable.svg",
    },
    {
      id: "secure",
      title: "Secure",
      description:
        "Hyperbolic guarantees the integrity of your requests and ensures unparalleled protection for your data by integrating state-of-the-art cryptography and confidential computation.",
      iconSrc: "/images/why/icon-agnostic.svg",
    },
    {
      id: "equitable",
      title: "Equitable",
      description:
        "Our innovative compensation model is designed to reward contributions, so everyone in our ecosystem benefits proportionally as the platform grows.",
      iconSrc: "/images/why/icon-secure.svg",
    },
  ] satisfies WhyPillar[],
};

export const LATEST_UPDATES_CONTENT = {
  eyebrow: "How it's going",
  heading: "Latest updates",
  items: [
    {
      title: "Hyperbolic’s GPU Marketplace Opens to 100 Waitlist Members",
      category: "Product",
      date: "April 10, 2024",
      href: "#",
      thumbnailSrc: "/images/news/news-5.png",
    },
    {
      title:
        "Hyperbolic Secures $7M Seed Round Led By Polychain Capital and Lightspeed Faction",
      category: "Company",
      date: "July 30, 2024",
      href: "#",
      thumbnailSrc: "/images/news/news-1.png",
    },
    {
      title: "Hyperbolic’s Ecosystem Architecture: A Comprehensive Overview",
      category: "News",
      date: "July 30, 2024",
      href: "#",
      thumbnailSrc: "/images/news/news-2.png",
    },
    {
      title: "The Hyperbolic Brand Manifesto",
      category: "Company",
      date: "April 5, 2024",
      href: "#",
      thumbnailSrc: "/images/news/news-3.png",
    },
    {
      title: "Introducing Hyperbolic",
      category: "Company",
      date: "April 4, 2024",
      href: "#",
      thumbnailSrc: "/images/news/news-4.png",
    },
  ] satisfies NewsUpdateItem[],
};

export const END_CTA_CONTENT = {
  heading: "This page has ended, but the possibilities remain endless.",
  ctaLabel: "Get Started",
  ctaHref: "#",
};
