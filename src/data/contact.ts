export interface SocialLinks {
  instagram?: string;
  whatsapp?: string;
  email?: string;
}

export interface ContactData {
  label: string;
  title: string;
  description: string;
  socialLinks: SocialLinks;
  finalStatement: {
    line1: string;
    line2: string;
    line3: string;
  };
  footer: {
    brand: string;
    copyright: string;
    location: string;
  };
}

export const CONTACT_DATA: ContactData = {
  label: "THE BROTHERHOOD CONTINUES",
  title: "STAY CONNECTED.",
  description: "One team. One brotherhood. The memories continue beyond the screen.",
  socialLinks: {
    instagram: "",
    whatsapp: "",
    email: "",
  },
  finalStatement: {
    line1: "ONE TEAM.",
    line2: "ONE BROTHERHOOD.",
    line3: "ONE STORY.",
  },
  footer: {
    brand: "BLUE BOYS ABBETTU",
    copyright: "© 2026 BLUE BOYS ABBETTU",
    location: "ABBETTU • MANGALORE",
  },
};
