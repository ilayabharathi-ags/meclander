import Image from 'next/image';
import './award-badge.css';

type AwardBadgeProps = {
  label: string;
  title: string;
  logo: string;
};

export function AwardBadge({ label, title, logo }: AwardBadgeProps) {
  return (
    <div className="award-badge">
      <Image unoptimized src={logo} alt="" width={56} height={56} />
      <div className="award-badge-copy">
        <span>{label}</span>
        <strong>{title}</strong>
      </div>
    </div>
  );
}
