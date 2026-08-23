export interface MemoryPhoto {
  id: string;
  image: string;
  aspectRatio?: "landscape" | "portrait" | "square" | "wide";
}

export interface MemoriesSectionConfig {
  label: string;
  title: string;
  supportingText: string;
  openButtonText: string;
  closeButtonText: string;
  audioPath: string;
}

export const MEMORIES_CONFIG: MemoriesSectionConfig = {
  label: "THE BB World",
  title: "MOMENTS THAT MADE US.",
  supportingText: "Every moment, every celebration, every memory — part of the story we built together.",
  openButtonText: "[ ENTER THE BB World ]",
  closeButtonText: "CLOSE BB World",
  audioPath: "/assets/audio/memories.mp3",
};

// All 30 real photograph files present in /public/assets/memories/
export const MEMORIES_DATA: MemoryPhoto[] = [
  { id: "mem1", image: "/assets/memories/mem1.jpeg", aspectRatio: "landscape" },
  { id: "mem3", image: "/assets/memories/mem3.jpeg", aspectRatio: "portrait" },
  { id: "mem4", image: "/assets/memories/mem4.jpeg", aspectRatio: "square" },
  { id: "mem5", image: "/assets/memories/mem5.jpeg", aspectRatio: "wide" },
  { id: "mem6", image: "/assets/memories/mem6.jpeg", aspectRatio: "landscape" },
  { id: "mem7", image: "/assets/memories/mem7.jpeg", aspectRatio: "portrait" },
  { id: "mem8", image: "/assets/memories/mem8.jpeg", aspectRatio: "wide" },
  { id: "mem9", image: "/assets/memories/mem9.jpeg", aspectRatio: "square" },
  { id: "mem10", image: "/assets/memories/mem10.jpeg", aspectRatio: "landscape" },
  { id: "mem11", image: "/assets/memories/mem11.jpeg", aspectRatio: "portrait" },
  { id: "mem12", image: "/assets/memories/mem12.jpeg", aspectRatio: "square" },
  { id: "mem13", image: "/assets/memories/mem13.jpeg", aspectRatio: "wide" },
  { id: "mem14", image: "/assets/memories/mem14.jpeg", aspectRatio: "landscape" },
  { id: "mem15", image: "/assets/memories/mem15.jpeg", aspectRatio: "portrait" },
  { id: "mem16", image: "/assets/memories/mem16.jpeg", aspectRatio: "square" },
  { id: "mem17", image: "/assets/memories/mem17.jpeg", aspectRatio: "wide" },
  { id: "mem18", image: "/assets/memories/mem18.jpeg", aspectRatio: "landscape" },
  { id: "mem19", image: "/assets/memories/mem19.jpeg", aspectRatio: "portrait" },
  { id: "mem20", image: "/assets/memories/mem20.jpeg", aspectRatio: "square" },
  { id: "mem21", image: "/assets/memories/mem21.jpeg", aspectRatio: "wide" },
  { id: "mem22", image: "/assets/memories/mem22.jpeg", aspectRatio: "landscape" },
  { id: "mem23", image: "/assets/memories/mem23.jpeg", aspectRatio: "portrait" },
  { id: "mem24", image: "/assets/memories/mem24.jpeg", aspectRatio: "square" },
  { id: "mem25", image: "/assets/memories/mem25.jpeg", aspectRatio: "wide" },
  { id: "mem26", image: "/assets/memories/mem26.jpeg", aspectRatio: "landscape" },
  { id: "mem27", image: "/assets/memories/mem27.jpeg", aspectRatio: "portrait" },
  { id: "mem28", image: "/assets/memories/mem28.jpeg", aspectRatio: "square" },
  { id: "mem29", image: "/assets/memories/mem29.jpeg", aspectRatio: "wide" },
  { id: "mem30", image: "/assets/memories/mem30.jpeg", aspectRatio: "landscape" },
  { id: "mem31", image: "/assets/memories/mem31.jpeg", aspectRatio: "portrait" },
];
