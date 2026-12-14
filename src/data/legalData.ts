export interface LegalDocument {
  title: string;
  updatedAt: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const LEGAL_DOCUMENTS: Record<"privacy" | "terms" | "faq", LegalDocument> = {
  privacy: {
    title: "Privacy Policy",
    updatedAt: "Last updated: July 2024",
    sections: [
      {
        heading: "1. Information We Collect",
        paragraphs: [
          "Hyperbolic Labs collects information you provide directly when subscribing to product updates, deploying compute nodes, or accessing AI inference endpoints.",
          "Telemetry and billing records are minimized and processed with cryptographic verification where supported.",
        ],
      },
      {
        heading: "2. How We Use Information",
        paragraphs: [
          "We use contact details solely to deliver requested communications, operate decentralized GPU scheduling, and maintain network reliability and security.",
        ],
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    updatedAt: "Last updated: July 2024",
    sections: [
      {
        heading: "1. Acceptance of Terms",
        paragraphs: [
          "By accessing Hyperbolic services, marketplace compute nodes, or API endpoints, you agree to comply with applicable laws and acceptable workload guidelines.",
        ],
      },
      {
        heading: "2. Compute & Inference Services",
        paragraphs: [
          "GPU marketplace pricing, availability, and pay-as-you-go metering are displayed prior to workload provisioning. Providers receive equitable payouts proportionate to verified uptime and compute output.",
        ],
      },
    ],
  },
  faq: {
    title: "Privacy FAQ",
    updatedAt: "Last updated: July 2024",
    sections: [
      {
        heading: "How does Hyperbolic protect inference prompts and model data?",
        paragraphs: [
          "Hyperbolic integrates verifiable computation and confidential execution safeguards so tenant payloads are isolated from untrusted host hardware.",
        ],
      },
      {
        heading: "Do you sell or share subscriber email addresses?",
        paragraphs: [
          "No. Email addresses submitted through the newsletter form are used strictly for Hyperbolic engineering, research, and product announcements.",
        ],
      },
    ],
  },
};
