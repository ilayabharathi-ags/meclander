import Image from 'next/image';
import { sitePath } from '@/lib/site-path';

export default function IntegrationHero({ logos }: { logos: readonly string[] }) {
  return (
    <div className="awards-logo-carousel" aria-hidden="true">
      {[false, true].map((reverse) => {
        const row = reverse ? [...logos].reverse() : logos;
        return (
          <div key={String(reverse)} className="awards-logo-carousel__row">
            {[0, 1].map((copy) => (
              <div key={copy} className="awards-logo-carousel__group">
                {row.map((logo) => (
                  <Image key={logo} unoptimized src={sitePath(logo)} alt="" width={100} height={62} />
                ))}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}
