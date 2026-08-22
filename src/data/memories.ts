export interface Memory {
  id: number;
  image: string;
  title?: string;
  description?: string;
  aspectRatio?: "landscape" | "portrait" | "square";
}

export const MEMORIES_DATA: Memory[] = [
  {
    id: 1,
    image: "/assets/memories/memory-01.jpg",
    title: "Championship Victory Moment",
    description: "The team celebrating together after winning our home tournament in Abbettu.",
    aspectRatio: "landscape",
  },
  {
    id: 2,
    image: "/assets/memories/memory-02.jpg",
    title: "Brotherhood Gathering",
    description: "Annual collective gathering celebrating unity and years of friendship.",
    aspectRatio: "portrait",
  },
  {
    id: 3,
    image: "/assets/memories/memory-03.jpg",
    title: "Tournament Finals",
    description: "High stakes intensity during the championship final match.",
    aspectRatio: "landscape",
  },
  {
    id: 4,
    image: "/assets/memories/memory-04.jpg",
    title: "Team Practice Session",
    description: "Training together at Abbettu grounds under the evening sun.",
    aspectRatio: "square",
  },
  {
    id: 5,
    image: "/assets/memories/memory-05.jpg",
    title: "Community Festival Celebration",
    description: "Blue Boys Abbettu participating in local cultural and sports festivals.",
    aspectRatio: "landscape",
  },
  {
    id: 6,
    image: "/assets/memories/memory-06.jpg",
    title: "Trophy Ceremony",
    description: "Receiving the championship honor surrounded by 24 brothers.",
    aspectRatio: "portrait",
  },
  {
    id: 7,
    image: "/assets/memories/memory-07.jpg",
    title: "Matchday Huddle",
    description: "One final team huddle before stepping onto the pitch.",
    aspectRatio: "landscape",
  },
  {
    id: 8,
    image: "/assets/memories/memory-08.jpg",
    title: "Off-Field Brotherhood",
    description: "Unforgettable moments shared beyond sports.",
    aspectRatio: "square",
  },
  {
    id: 9,
    image: "/assets/memories/memory-09.jpg",
    title: "Inaugural Cup Win",
    description: "The historic first tournament victory that brought us all together.",
    aspectRatio: "landscape",
  },
  {
    id: 10,
    image: "/assets/memories/memory-10.jpg",
    title: "Evening Training",
    description: "Relentless dedication on the field after sunset.",
    aspectRatio: "portrait",
  },
  {
    id: 11,
    image: "/assets/memories/memory-11.jpg",
    title: "Supportive Fans & Family",
    description: "Our Abbettu community standing behind us in every match.",
    aspectRatio: "landscape",
  },
  {
    id: 12,
    image: "/assets/memories/memory-12.jpg",
    title: "The Legacy Photo",
    description: "All 24 members united under the Blue Boys Abbettu emblem.",
    aspectRatio: "landscape",
  },
];
