import { getSector } from "@/lib/data";
import { ITCinematicExperience } from "@/components/it-cinematic-experience";

export function ITSectorPage() {
  const sector = getSector("it");
  if (!sector) return null;
  return <ITCinematicExperience />;
}
