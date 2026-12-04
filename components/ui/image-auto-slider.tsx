import Image from 'next/image';
import { sitePath } from '@/lib/site-path';

type Slide = { file: string; label: string; half?: 'left' | 'right' };

export function ImageAutoSlider({ images }: { images: readonly Slide[] }) {
  return (
    <div className="award-slider">
      <div className="award-slider-track">
        {[false, true].map((duplicate) => (
          <ul key={String(duplicate)} className="award-slider-group" aria-hidden={duplicate || undefined}>
            {images.map(({ file, label, half }) => (
              <li key={label} className="award-slide" data-half={half}>
                <div className="award-image-window">
                  <Image src={sitePath('/awards/' + file)} alt={duplicate ? '' : label} fill unoptimized />
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
