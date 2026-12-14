export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  portraitSrc: string;
  linkedinHref?: string;
  twitterHref?: string;
}

export interface InvestorLogo {
  name: string;
  src: string;
}

export const ABOUT_HERO = {
  eyebrow: "Computing Power for All",
  heading: "The future of AI is collaborative.",
};

export const ABOUT_WHY_WE_EXIST = {
  eyebrow: "Why we exist",
  blocks: [
    {
      title: "Open source does not mean open access.",
      body: "Our initiative is driven by the belief that AI should be an openly shared asset. However, simply open sourcing AI models is insufficient. The predominance of large data centers controlling GPU resources presents a significant obstacle, creating a barrier to AI accessibility. In order to let all people have truly unfettered access to AI, we not only need open-source models but also open access to computing resources.",
    },
    {
      title: "Everyone wins when everyone contributes.",
      body: "We believe the future of AI is collaborative. At Hyperbolic, we’re building an open-access platform for AI development by aggregating idle computing resources and making it seamlessly simple to use them. Our approach allows individuals and organizations to use collective computing capacity for AI model training and host models on our platform — thus enabling open access to AI.",
    },
  ],
};

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Dr. Jasper (Yue) Zhang",
    role: "Co-Founder & CEO",
    bio: "Completed Math Ph.D. at UC Berkeley in 2 years. Gold Medalist at Alibaba Global Math Competition and Chinese Mathematical Olympiad. Previously at Ava Labs and Citadel Securities.",
    portraitSrc: "/images/about/jasper.png",
    linkedinHref: "#",
    twitterHref: "#",
  },
  {
    name: "Dr. Yuchen Jin",
    role: "Co-Founder & CTO",
    bio: "Led Relax, an innovative open-source AI compiler within Apache TVM. Holds a Ph.D. in CS Systems and Networking, from the University of Washington, with publications at top conferences including ICLR, SIGCOMM, NSDI, and SOSP.",
    portraitSrc: "/images/about/yuchen.png",
    linkedinHref: "#",
    twitterHref: "#",
  },
  {
    name: "Jeremy Hazan",
    role: "Business Operations Lead",
    bio: "Dual master’s in Information Science from Cornell. Co-founded the acclaimed Cornell Tech Blockchain Club. First APM at Ava Labs, spanning NY & Tokyo offices. Ex-PM intern in AI at CNRS.",
    portraitSrc: "/images/about/jeremy.png",
    linkedinHref: "#",
    twitterHref: "#",
  },
  {
    name: "Peggy Wang",
    role: "Founding Product Designer",
    bio: "Master’s degree in Digital Media Design from NYU. Bachelor of Laws from Peking University. Ex-Microsoft intern.",
    portraitSrc: "/images/about/peggy.png",
    twitterHref: "#",
  },
  {
    name: "Viktor Lantos",
    role: "Senior Full-Stack Engineer",
    bio: "UCLA dropout with a Fintech background, now building the future of the decentralized AI with Hyperbolic.",
    portraitSrc: "/images/about/viktor.png",
    linkedinHref: "#",
  },
  {
    name: "Yoofi Quansah",
    role: "Senior Platform Engineer",
    bio: "Highly experienced generalist engineer, with a keen interest in platform related technologies, and improving the lives of developers. M.S. in Computer Science from USC.",
    portraitSrc: "/images/about/yoofi.png",
    linkedinHref: "#",
  },
];

export const FOUNDING_STORY = {
  eyebrow: "How we started",
  title: "Founding Story",
  lead: "The Hyperbolic story begins with the stories of others.",
  paragraphs: [
    "From vantage points within startups and academia, our founders saw talented people with promising ideas get stuck, again and again, when they couldn’t access compute and inference tools.",
    "They saw a Stanford postdoc blocked after he was unable to afford the thousands of GPUs needed to experiment with pushing the limit of LLMs. They saw a Berkeley professor struggle to find a sufficient machine for her research on the confidential computation of AI (aiming to ensure user privacy isn’t compromised by companies). They saw a startup, trying to train an AI model for their own use case, give up after realizing how much renting machines would reduce their runway. They saw a bright developer, who had built an app similar to Perplexity using OpenAI API, drastically limit users due to the API rate limit and excessive costs.",
    "Different people, different projects, same story. And it turned out these stories were lived by AI innovators all over the world. The bottleneck to progress was not a lack of talent or enthusiasm, but compute. So they looked for it.",
    "It wasn’t hard to find, it just wasn’t accessible. There are over two billion personal computers in the world and most of them sit idle for more than 19 hours a day. Additionally, a common situation has emerged where companies reserve machines from data centers for years, only to abandon strategies that leave their purchased resources unused. This prevalence has only been exacerbated by advancements in efficiency, like Ethereum’s shift to proof of stake, where the computing power equivalent of 10 million RTX 3090 GPUs was left without purpose nearly overnight.",
    "Hyperbolic was founded to make sure generational breakthroughs aren’t left in the dust simply because great brain power lacked affordable computing power. We believe the future of AI is collaborative and open, and we’re working to make it possible every day.",
  ],
};

export const INVESTORS: InvestorLogo[] = [
  { name: "Polychain Capital", src: "/images/investors/polychain.svg" },
  { name: "Lightspeed Faction", src: "/images/investors/faction.svg" },
  { name: "Avalanche", src: "/images/investors/avalanche.svg" },
  { name: "Samsung Next", src: "/images/investors/samsung-next.svg" },
  { name: "IMO Ventures", src: "/images/investors/imo-ventures.svg" },
  { name: "SNZ", src: "/images/investors/snz.svg" },
  { name: "LongHash Ventures", src: "/images/investors/longhash.svg" },
  { name: "Modular Capital", src: "/images/investors/modular.svg" },
  { name: "Bankless Ventures", src: "/images/investors/bankless.svg" },
  { name: "IOSG Ventures", src: "/images/investors/iosg.png" },
  { name: "Chapter One", src: "/images/investors/chapter-1.svg" },
];
