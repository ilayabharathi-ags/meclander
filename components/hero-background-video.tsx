import { sitePath } from '@/lib/site-path';
import ResponsiveBackgroundVideo from '@/components/ui/responsive-background-video';

export default function HeroBackgroundVideo() {
  return (
    <div className="first-hero-video-frame" aria-hidden="true">
      <ResponsiveBackgroundVideo
        className="first-hero-video"
        desktopSrc={sitePath('/mec-animated-steps.mp4')}
        mobileSrc={sitePath('/mec-animated-steps-mobile.mp4')}
        poster={sitePath('/mec-animated-steps-poster.webp')}
      />
    </div>
  );
}
