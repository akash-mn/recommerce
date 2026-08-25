export type NavLink = {
  label: string;
  href: string;
  icon?: string; // material symbol name
};

export const mainNav: NavLink[] = [
  { label: "Sell Phone", href: "/sell/mobile" },
  { label: "Sell Laptop", href: "/sell/laptop" },
  { label: "Sell Tablet", href: "/sell/tablet" },
  { label: "Buy Devices", href: "/buy" },
  { label: "Articles", href: "/articles" },
];

export const categoryNav: NavLink[] = [
  { label: "Phones", href: "/sell/mobile", icon: "smartphone" },
  { label: "Laptops", href: "/sell/laptop", icon: "laptop_mac" },
  { label: "Tablets", href: "/sell/tablet", icon: "tablet_mac" },
  { label: "Watches", href: "/sell/watch", icon: "watch" },
];

export const footerNav = {
  services: [
    { label: "Sell Phone", href: "/sell/mobile" },
    { label: "Sell Laptop", href: "/sell/laptop" },
    { label: "Sell Tablet", href: "/sell/tablet" },
    { label: "Buy Used", href: "/buy" },
  ] as NavLink[],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
  ] as NavLink[],
  support: [
    { label: "Contact Us", href: "/contact" },
    { label: "FAQs", href: "/faq" },
    { label: "Track My Pickup", href: "/track" },
  ] as NavLink[],
};
