import { CinematicHero } from "@/components/cinematic/CinematicHero";
import { EditorialSections } from "@/components/editorial/EditorialSections";

export default function Home() {
  return (
    <>
      <CinematicHero mode="homepage" />
      <EditorialSections />
    </>
  );
}
