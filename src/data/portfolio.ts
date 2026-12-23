export interface ProjectItem {
  name: string;
  url: string;
  category: string;
}

export interface ContactLink {
  label: string;
  url: string;
  external?: boolean;
}

export const PERSONAL_INFO = {
  smallLabel: "INDEPENDENT DESIGNER & DEVELOPER",
  heading: "Harsh Gohil.",
  subheading: "Web Designer & Creative Developer",
  description:
    "I design and build premium digital experiences for brands and businesses. From visual direction and UI/UX to development and deployment.",
  highlight: "36+ Websites | 30+ Clients",
  location: "Ahmedabad, Gujarat, India",
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    name: "De'Caves",
    url: "https://www.decaves.in/",
    category: "Architecture",
  },
  {
    name: "Vihani Packaging",
    url: "https://vihani-packaging.vercel.app/",
    category: "Industrial Packaging",
  },
  {
    name: "Real Estate",
    url: "https://real-estate-pi-eight-84.vercel.app/",
    category: "Real Estate",
  },
  {
    name: "Lazlle",
    url: "https://www.lazlle.com/",
    category: "Digital Studio",
  },
  {
    name: "Kaiross",
    url: "https://kaiross-kappa.vercel.app/",
    category: "Brand Website",
  },
  {
    name: "Buzzwork",
    url: "https://buzzwork.co.in/",
    category: "Business Website",
  },
  {
    name: "Devashree Vaid",
    url: "https://devashree-vaid.vercel.app/",
    category: "Personal Brand",
  },
  {
    name: "Rekha Garments",
    url: "https://rekhagarments.com/",
    category: "Fashion & Retail",
  },
  {
    name: "Eagle Fitness",
    url: "https://eagle-fitness-zeta.vercel.app/",
    category: "Fitness",
  },
  {
    name: "Berryque",
    url: "https://berryque.lazlle.com/",
    category: "Food & Hospitality",
  },
  {
    name: "Godly Design",
    url: "https://godly.design/",
    category: "Digital Experience",
  },
  {
    name: "Yum Design",
    url: "https://yum.design/",
    category: "Food & Hospitality",
  },
];

export const CONTACT_INFO = {
  heading: "Have a project in mind?",
  description: "Let's create something meaningful.",
  links: [
    {
      label: "Email Me",
      url: "mailto:harshgohil.biz@gmail.com",
      external: false,
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/harshgohil9/",
      external: true,
    },
    {
      label: "GitHub",
      url: "https://github.com/harshh999",
      external: true,
    },
  ] satisfies ContactLink[],
} as const;
