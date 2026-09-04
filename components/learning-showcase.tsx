'use client';

import { BriefcaseBusiness, Link as LinkIcon, Users } from 'lucide-react';

import HeroSection from '@/components/ui/hero-section-9';

export function LearningShowcase() {
  const goTo = (hash: string) => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <HeroSection
      title={<>A new way to learn<br />and build.</>}
      subtitle="MEC combines AI-native engineering, real industry challenges and experienced mentors so students graduate ready to create—not just participate."
      actions={[
        { text: 'Explore programs', onClick: () => goTo('#programs'), className: 'bg-[#11110f] text-white hover:bg-[#11110f]/85' },
        { text: 'Apply now', onClick: () => goTo('#apply'), variant: 'outline', className: 'border-black bg-transparent hover:bg-[#caff3d]' },
      ]}
      stats={[
        { value: '41.1K+', label: 'Aspirants', icon: <Users className="h-5 w-5" /> },
        { value: '100+', label: 'Industry mentors', icon: <BriefcaseBusiness className="h-5 w-5" /> },
        { value: 'AI-native', label: 'Resources', icon: <LinkIcon className="h-5 w-5" /> },
      ]}
      images={[
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=1200&auto=format&fit=crop',
        'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200&auto=format&fit=crop',
      ]}
    />
  );
}
