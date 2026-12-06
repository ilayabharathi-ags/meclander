import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ColorFillCard } from '@/components/ui/color-fill-card';
import { sitePath } from '@/lib/site-path';
import './colorful-campus-bridge.css';

const RAINBOW_FLOOD =
  'linear-gradient(118deg, #ff7b9c 0%, #ffa94d 16%, #ffe066 32%, #8ce99a 48%, #5ce1e6 64%, #74c0fc 80%, #b197fc 91%, #f783ac 100%)';

/**
 * Full-width permanently vibrant Colorful Campus ColorFillCard between Student Story and Culturals.
 */
export function ColorfulCampusBridge() {
  return (
    <section
      className="campus-colorful-bridge"
      aria-labelledby="colorful-campus-heading"
    >
      <div className="campus-colorful-bridge-backdrop" aria-hidden="true" />
      <div className="campus-colorful-bridge-seam" aria-hidden="true" />

      <div className="campus-colorful-bridge-inner">
        <ColorFillCard
          baseColor="#080808"
          fillColor={RAINBOW_FLOOD}
          textColor="#ffffff"
          fillTextColor="#09090b"
          secondaryTextColor="#b4b7b0"
          fillSecondaryTextColor="#18181b"
          borderColor="rgba(255, 255, 255, 0.16)"
          fillBorderColor="rgba(255, 255, 255, 0.6)"
          glow
          glowColor="rgba(177, 151, 252, 0.36)"
          origin="center"
          duration={0}
          lift={0}
          trigger="manual"
          isFilled
          className="campus-colorful-card w-full !cursor-default rounded-[20px] p-7 sm:p-10 lg:px-14 lg:py-12"
        >
          <div className="campus-colorful-card-inner grid gap-7 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] lg:items-center lg:gap-12">
            <div className="flex flex-col items-start gap-4">
              <div className="flex items-center gap-3">
                <span className="campus-colorful-spectrum-bar inline-block shrink-0" aria-hidden="true" />
                <p className="campus-colorful-card-eyebrow inline-flex items-center gap-1.5 font-mono">
                  <Sparkles className="size-3.5 shrink-0" aria-hidden="true" />
                  Life in Full Spectrum
                </p>
              </div>

              <h2 id="colorful-campus-heading" className="campus-colorful-card-title text-balance">
                Colorful Campus
              </h2>
            </div>

            <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
              <p className="campus-colorful-card-copy max-w-xl">
                From packed fest nights and turf games to late-night studio builds, every student
                circle brings its own color and energy to MEC.
              </p>

              <Link
                href={sitePath('/home')}
                className="campus-colorful-home-btn inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 rounded-full bg-[#09090b] px-6 py-3 text-sm font-semibold text-white no-underline transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#09090b]"
              >
                Back to Home
                <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </ColorFillCard>
      </div>
    </section>
  );
}

export default ColorfulCampusBridge;
