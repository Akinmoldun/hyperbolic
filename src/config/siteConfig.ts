export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
  iconSrc?: string;
}

export interface DrawerSection {
  title: string;
  href: string;
  external?: boolean;
  iconSrc?: string;
  anchors?: { label: string; href: string }[];
}

export interface FooterColumn {
  links: NavLinkItem[];
}

export const SITE_THEME = {
  brandAccent: "#594CE9",
  brandHover: "#4A3DD8",
  canvasBg: "#FFFFFF",
  surfaceSubtle: "#F5F5F5",
  surfaceLavender: "#F3F2FA",
  inkPrimary: "#5C5C5C",
  inkStrong: "#2C2C2E",
  inkMuted: "#787880",
  borderHairline: "#E5E5EA",
} as const;

export const SITE_CONFIG = {
  brandName: "Hyperbolic",
  tagline: "The Open-Access AI Cloud",
  copyright: "© Hyperbolic 2026",
  authorAttribution: {
    prefix: "Built by",
    name: "Akinmoladun Damilare",
    githubUrl: "https://github.com/Akinmoldun",
  },
  launchAppHref: "#",
  launchAppLabel: "Launch App",

  topNavLinks: [
    { label: "About", href: "/about", iconSrc: "/images/icons/menucard.svg" },
    { label: "Docs", href: "#", iconSrc: "/images/icons/doc.svg" },
    { label: "Blog", href: "/#updates", iconSrc: "/images/icons/book.svg" },
    { label: "Careers", href: "#", iconSrc: "/images/icons/person.svg" },
  ] satisfies NavLinkItem[],

  drawerSections: [
    {
      title: "Home",
      href: "/",
      iconSrc: "/images/icons/house.svg",
      anchors: [
        { label: "Who we help", href: "/#who-we-help" },
        { label: "Who we are", href: "/#team" },
        { label: "What users say", href: "/#testimonials" },
        { label: "What we provide", href: "/#services" },
        { label: "Why use Hyperbolic", href: "/#why" },
        { label: "How it's going", href: "/#updates" },
      ],
    },
    {
      title: "About",
      href: "/about",
      iconSrc: "/images/icons/menucard.svg",
      anchors: [
        { label: "Why we exist", href: "/about#why" },
        { label: "Who we are", href: "/about#team" },
        { label: "How we started", href: "/about#how" },
        { label: "Who backs us", href: "/about#investors" },
        { label: "Work with us", href: "/about#contact" },
      ],
    },
    {
      title: "Docs",
      href: "#",
      iconSrc: "/images/icons/doc.svg",
    },
    {
      title: "Blog",
      href: "/#updates",
      iconSrc: "/images/icons/book.svg",
    },
    {
      title: "Login",
      href: "#",
      iconSrc: "/images/icons/person.svg",
    },
  ] satisfies DrawerSection[],

  footerColumns: [
    {
      links: [
        { label: "X", href: "#" },
        { label: "Discord", href: "#" },
        { label: "LinkedIn", href: "#" },
        { label: "Youtube", href: "#" },
        { label: "Contact", href: "#" },
      ],
    },
    {
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/about" },
        { label: "Careers", href: "#" },
        { label: "Docs", href: "#" },
        { label: "Launch App", href: "#" },
      ],
    },
    {
      links: [
        { label: "Ambassador Program", href: "#" },
        { label: "Media Kit", href: "#" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Use", href: "/terms" },
        { label: "Privacy FAQ", href: "/privacy/faq" },
      ],
    },
  ] satisfies FooterColumn[],
};
