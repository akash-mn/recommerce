export const siteConfig = {
  name: "Recommerce",
  legalName: "Recommerce Elite Pvt. Ltd.",
  tagline: "Sell Old Phone, Tablet & Laptop Gadgets for Instant Cash at Your Doorstep",
  description:
    "India's premium device recommerce platform. Get an instant, accurate valuation for your phone, laptop, tablet or watch, free doorstep pickup, and on-the-spot UPI payment. 100% safe, certified data erasure.",
  url: "https://recommerce.example.com",
  ogImage: "/images/og-cover.jpg",
  contact: {
    email: "support@recommerce.example.com",
    phone: "+91 80-4567-8900",
    whatsapp: "+91 98765-43210",
    address: "4th Floor, Prestige Tech Park, Bengaluru, Karnataka 560103, India",
  },
  social: {
    instagram: "https://instagram.com/recommerce",
    linkedin: "https://linkedin.com/company/recommerce",
    twitter: "https://x.com/recommerce",
    youtube: "https://youtube.com/@recommerce",
  },
  defaultCity: "Bengaluru",
} as const;

export type SiteConfig = typeof siteConfig;
