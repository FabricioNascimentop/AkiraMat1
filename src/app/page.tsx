import { Presentation } from "@/components/presentation/Presentation";
import { slides } from "@/data/slides";

export default function Home() {
  return <Presentation slides={slides} />;
}