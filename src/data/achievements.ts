export interface Achievement {
  id: number;
  year: string;
  title: string;
  category?: string;
  location?: string;
  description: string;
  image: string;
  isFeatured?: boolean;
}

export const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 1,
    year: "2026",
    title: "ABBETTU PREMIER LEAGUE CHAMPIONS",
    category: "CHAMPIONSHIP",
    location: "ABBETTU GROUNDS, KARNATAKA",
    description: "A defining victory that became an indelible part of the Blue Boys Abbettu story. Undefeated tournament run before our home crowd.",
    image: "/assets/achievements/achievement-01.jpg",
    isFeatured: true,
  },
  {
    id: 2,
    year: "2025",
    title: "DISTRICT BROTHERHOOD CUP",
    category: "CHAMPIONSHIP",
    location: "MANGALORE ARENA",
    description: "Dominant tournament performance showcasing relentless teamwork, discipline, and tactical brilliance.",
    image: "/assets/achievements/achievement-02.jpg",
  },
  {
    id: 3,
    year: "2025",
    title: "REGIONAL TOURNAMENT RUNNERS-UP",
    category: "RUNNERS UP",
    location: "UDUPI ARENA",
    description: "Fierce competitive battle reaching the grand final through grit, stamina, and mutual brotherhood.",
    image: "/assets/achievements/achievement-03.jpg",
  },
  {
    id: 4,
    year: "2024",
    title: "ANNUAL COMMUNITY SPORTS FESTIVAL",
    category: "TOURNAMENT",
    location: "ABBETTU",
    description: "Community sports victory celebrating local talent, passion, and collective unity.",
    image: "/assets/achievements/achievement-04.jpg",
  },
  {
    id: 5,
    year: "2024",
    title: "FAIR PLAY & SPORTSMANSHIP AWARD",
    category: "HONOR",
    location: "KARNATAKA SPORTS COUNCIL",
    description: "Honored for exemplary brotherhood, integrity, and respect both on and off the field.",
    image: "/assets/achievements/achievement-05.jpg",
  },
  {
    id: 6,
    year: "2023",
    title: "FOUNDATION BROTHERHOOD TROPHY",
    category: "CHAMPIONSHIP",
    location: "ABBETTU",
    description: "The inaugural trophy that marked the beginning of our competitive championship legacy.",
    image: "/assets/achievements/achievement-06.jpg",
  },
  {
    id: 7,
    year: "2023",
    title: "INTER-COLLECTIVE CHALLENGE SHIELD",
    category: "CHAMPIONSHIP",
    location: "DAKSHINA KANNADA",
    description: "A hard-fought victory against elite regional teams, establishing Blue Boys Abbettu as a formidable force.",
    image: "/assets/achievements/achievement-07.jpg",
  },
  {
    id: 8,
    year: "2022",
    title: "FIRST COLLECTIVE VICTORY",
    category: "HONOR",
    location: "ABBETTU",
    description: "Our historic first win that bonded 24 brothers together and sparked the spirit of Blue Boys Abbettu.",
    image: "/assets/achievements/achievement-08.jpg",
  },
];
