import StatsBento from '@/components/ui/stats-bento';
import { CoverFlowCarousel } from '@/components/ui/3-d-coverflow-carousel';
import CampusLifeSections from '@/components/campus-life/campus-life-sections';
import { ParallaxComponent } from '@/components/ui/parallax-scrolling';

export const metadata = { title: "Campus Life | Madras Engineering College" };

export default function Page() {
  return (
    <main className="campus-minimal-page">
      <ParallaxComponent />
      <StatsBento label="Culturals & Fun" startupProfiles />
      <CoverFlowCarousel />
      <CampusLifeSections />
    </main>
  );
}
