import { Metadata } from "next";
import { MemoriesPageContent } from "@/components/memories/MemoriesPageContent";

export const metadata: Metadata = {
  title: "The Archive • BLUE BOYS ABBETTU",
  description: "Moments that made us. Explore the authentic memory archive of Blue Boys Abbettu.",
};

export default function MemoriesPage() {
  return <MemoriesPageContent />;
}
