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
}

export const MEMORIES_CONFIG: MemoriesSectionConfig = {
  label: "THE ARCHIVE",
  title: "MOMENTS THAT MADE US.",
  supportingText: "Every moment. Every memory. One brotherhood.",
  openButtonText: "OPEN THE ARCHIVE",
  closeButtonText: "CLOSE ARCHIVE",
};

export const MEMORIES_DATA: MemoryPhoto[] = [
  { id: "memory-01", image: "/assets/memories/memory-01.jpg", aspectRatio: "landscape" },
  { id: "memory-02", image: "/assets/memories/memory-02.jpg", aspectRatio: "portrait" },
  { id: "memory-03", image: "/assets/memories/memory-03.jpg", aspectRatio: "square" },
  { id: "memory-04", image: "/assets/memories/memory-04.jpg", aspectRatio: "wide" },
  { id: "memory-05", image: "/assets/memories/memory-05.jpg", aspectRatio: "landscape" },
  { id: "memory-06", image: "/assets/memories/memory-06.jpg", aspectRatio: "portrait" },
  { id: "memory-07", image: "/assets/memories/memory-07.jpg", aspectRatio: "square" },
  { id: "memory-08", image: "/assets/memories/memory-08.jpg", aspectRatio: "landscape" },
  { id: "memory-09", image: "/assets/memories/memory-09.jpg", aspectRatio: "wide" },
  { id: "memory-10", image: "/assets/memories/memory-10.jpg", aspectRatio: "portrait" },
  { id: "memory-11", image: "/assets/memories/memory-11.jpg", aspectRatio: "landscape" },
  { id: "memory-12", image: "/assets/memories/memory-12.jpg", aspectRatio: "square" },
];
