'use client';

import * as React from 'react';
import { ClaudeAI, Github, OpenAI } from '@/components/ui/brand-logos';
import { FaAws } from 'react-icons/fa';
import {
  SiAndroid,
  SiAngular,
  SiAnthropic,
  SiApple,
  SiCloudflare,
  SiCplusplus,
  SiCursor,
  SiDeepseek,
  SiDocker,
  SiDotnet,
  SiFastapi,
  SiFirebase,
  SiGithubcopilot,
  SiGo,
  SiGoogle,
  SiGooglechrome,
  SiGraphql,
  SiHuggingface,
  SiJavascript,
  SiJupyter,
  SiKaggle,
  SiKotlin,
  SiKubernetes,
  SiLangchain,
  SiLinux,
  SiMistralai,
  SiMlflow,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiNvidia,
  SiOllama,
  SiPerplexity,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiPytorch,
  SiReact,
  SiRedis,
  SiRust,
  SiScikitlearn,
  SiStreamlit,
  SiSvelte,
  SiSwift,
  SiTailwindcss,
  SiTensorflow,
  SiTerraform,
  SiTypescript,
  SiVercel,
  SiVuedotjs,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import {
  FloatingIconsHero,
  type FloatingIconItem,
  type FloatingIconsHeroProps,
} from '@/components/ui/floating-icons-hero-section';

type SvgComponent = React.ComponentType<
  React.SVGProps<SVGSVGElement> & { size?: number | string; color?: string }
>;

/** Adapts an AI or developer brand SVG component into a borderless FloatingIconItem mark. */
function makeBrandIcon(Component: SvgComponent, brandColor: string) {
  const BrandIcon = ({ className, style, ...props }: React.SVGProps<SVGSVGElement>) => (
    <Component
      aria-hidden="true"
      size="100%"
      color={brandColor}
      className={className}
      style={{ color: brandColor, ...style }}
      {...props}
    />
  );
  BrandIcon.displayName = `FloatingBrand(${Component.displayName ?? Component.name ?? 'Icon'})`;
  return BrandIcon;
}

/** 38 AI & engineering icons sized cleanly for the first centered orbital constellation. */
const orbitalBrandIcons: React.FC<React.SVGProps<SVGSVGElement>>[] = [
  makeBrandIcon(OpenAI, '#11170d'),
  makeBrandIcon(ClaudeAI, '#B83B14'),
  makeBrandIcon(SiGithubcopilot, '#11170d'),
  makeBrandIcon(SiPython, '#174578'),
  makeBrandIcon(SiDeepseek, '#1E3BB8'),
  makeBrandIcon(Github, '#11170d'),
  makeBrandIcon(SiPerplexity, '#0B4F59'),
  makeBrandIcon(FaAws, '#17202A'),
  makeBrandIcon(SiTensorflow, '#BD4000'),
  makeBrandIcon(SiOllama, '#11170d'),
  makeBrandIcon(SiPytorch, '#B92409'),
  makeBrandIcon(SiHuggingface, '#6E3D00'),
  makeBrandIcon(VscVscode, '#004E99'),
  makeBrandIcon(SiDocker, '#0B469E'),
  makeBrandIcon(SiLinux, '#11170d'),
  makeBrandIcon(SiCursor, '#11170d'),
  makeBrandIcon(SiRust, '#11170d'),
  makeBrandIcon(SiLangchain, '#0F3333'),
  makeBrandIcon(SiVercel, '#11170d'),
  makeBrandIcon(SiNvidia, '#173B00'),
  makeBrandIcon(SiReact, '#03526E'),
  makeBrandIcon(SiKubernetes, '#12409E'),
  makeBrandIcon(SiTypescript, '#16488A'),
  makeBrandIcon(SiNextdotjs, '#11170d'),
  makeBrandIcon(SiPostgresql, '#1A4678'),
  makeBrandIcon(SiGo, '#02536E'),
  makeBrandIcon(SiJupyter, '#B84405'),
  makeBrandIcon(SiMistralai, '#B53900'),
  makeBrandIcon(SiFastapi, '#005F54'),
  makeBrandIcon(SiAnthropic, '#11170d'),
  makeBrandIcon(SiTailwindcss, '#025A87'),
  makeBrandIcon(SiRedis, '#A6180F'),
  makeBrandIcon(SiGraphql, '#A3145B'),
  makeBrandIcon(SiNodedotjs, '#1B5E20'),
  makeBrandIcon(SiScikitlearn, '#B84B00'),
  makeBrandIcon(SiKaggle, '#005B85'),
  makeBrandIcon(SiStreamlit, '#B92409'),
  makeBrandIcon(SiMlflow, '#025A87'),
];

/** 54 developer, cloud, OS, and AI icons for the 9-column x 6-row split grid & mobile grid. */
const gridBrandIcons: React.FC<React.SVGProps<SVGSVGElement>>[] = [
  makeBrandIcon(SiPython, '#174578'),
  makeBrandIcon(SiReact, '#03526E'),
  makeBrandIcon(SiJavascript, '#2D2700'),
  makeBrandIcon(SiTypescript, '#16488A'),
  makeBrandIcon(SiDocker, '#0B469E'),
  makeBrandIcon(SiKubernetes, '#12409E'),
  makeBrandIcon(FaAws, '#17202A'),
  makeBrandIcon(Github, '#11170d'),
  makeBrandIcon(SiApple, '#11170d'),
  makeBrandIcon(SiAndroid, '#1F5C13'),
  makeBrandIcon(VscVscode, '#004E99'),
  makeBrandIcon(SiRust, '#11170d'),
  makeBrandIcon(SiGo, '#02536E'),
  makeBrandIcon(SiLinux, '#11170d'),
  makeBrandIcon(OpenAI, '#11170d'),
  makeBrandIcon(ClaudeAI, '#B83B14'),
  makeBrandIcon(SiTensorflow, '#BD4000'),
  makeBrandIcon(SiPytorch, '#B92409'),
  makeBrandIcon(SiAngular, '#B30D2E'),
  makeBrandIcon(SiVuedotjs, '#1D5E3A'),
  makeBrandIcon(SiSvelte, '#BD3300'),
  makeBrandIcon(SiNextdotjs, '#11170d'),
  makeBrandIcon(SiNodedotjs, '#1B5E20'),
  makeBrandIcon(SiGraphql, '#A3145B'),
  makeBrandIcon(SiPostgresql, '#1A4678'),
  makeBrandIcon(SiMongodb, '#145C24'),
  makeBrandIcon(SiRedis, '#A6180F'),
  makeBrandIcon(SiHuggingface, '#6E3D00'),
  makeBrandIcon(SiDeepseek, '#1E3BB8'),
  makeBrandIcon(SiCursor, '#11170d'),
  makeBrandIcon(SiVercel, '#11170d'),
  makeBrandIcon(SiNvidia, '#173B00'),
  makeBrandIcon(SiGoogle, '#11170d'),
  makeBrandIcon(SiFirebase, '#B84A00'),
  makeBrandIcon(SiSwift, '#BA3614'),
  makeBrandIcon(SiKotlin, '#5933B5'),
  makeBrandIcon(SiCplusplus, '#004B8D'),
  makeBrandIcon(SiDotnet, '#3B1D8E'),
  makeBrandIcon(SiTerraform, '#4E2EA8'),
  makeBrandIcon(SiPostman, '#BA421A'),
  makeBrandIcon(SiCloudflare, '#B34D00'),
  makeBrandIcon(SiGooglechrome, '#13498C'),
  makeBrandIcon(SiTailwindcss, '#025A87'),
  makeBrandIcon(SiFastapi, '#005F54'),
  makeBrandIcon(SiLangchain, '#0F3333'),
  makeBrandIcon(SiOllama, '#11170d'),
  makeBrandIcon(SiPerplexity, '#0B4F59'),
  makeBrandIcon(SiGithubcopilot, '#11170d'),
  makeBrandIcon(SiAnthropic, '#11170d'),
  makeBrandIcon(SiJupyter, '#B84405'),
  makeBrandIcon(SiMistralai, '#B53900'),
  makeBrandIcon(SiKaggle, '#005B85'),
  makeBrandIcon(SiStreamlit, '#B92409'),
  makeBrandIcon(SiMlflow, '#025A87'),
];

const centeredPositions: string[] = [
  'top-[2%] left-[6%] md:top-[18%] md:left-[9%] xl:top-[12%] xl:left-[7%]',
  'top-[4%] left-[44%] md:top-[17%] md:left-[26%] xl:top-[10%] xl:left-[21%]',
  'hidden lg:flex lg:top-[22%] lg:left-[44%] xl:top-[13%] xl:left-[34%]',
  'hidden md:flex md:top-[18%] md:left-[58%] xl:top-[11%] xl:left-[48%]',
  'top-[2%] right-[6%] md:top-[18%] md:right-[21%] md:left-auto xl:top-[14%] xl:right-[36%]',
  'hidden lg:flex lg:top-[17%] lg:right-[8%] xl:top-[16%] xl:right-[20%]',
  'hidden xl:flex xl:top-[16%] xl:right-[9%]',
  'hidden lg:flex lg:top-[33%] lg:left-[4%] xl:top-[29%] xl:left-[4%]',
  'hidden md:flex md:top-[26%] md:left-[12%] xl:top-[22%] xl:left-[11%]',
  'hidden xl:flex xl:top-[24%] xl:left-[29%] 2xl:top-[26%] 2xl:left-[32%]',
  'hidden xl:flex xl:top-[24%] xl:right-[29%] 2xl:top-[26%] 2xl:right-[32%]',
  'top-[11%] left-[23%] md:top-[27%] md:right-[11%] md:left-auto xl:top-[26%] xl:right-[11%]',
  'top-[10%] right-[22%] md:top-[38%] md:right-[4%] md:left-auto xl:top-[38%] xl:right-[4%]',
  'hidden md:flex md:top-[44%] md:left-[4%] xl:top-[42%] xl:left-[8%]',
  'hidden xl:flex xl:top-[53%] xl:left-[4%]',
  'hidden lg:flex lg:top-[64%] lg:left-[21%] xl:top-[61%] xl:left-[31%] 2xl:left-[34%]',
  'hidden md:flex md:top-[50%] md:right-[4%] xl:top-[52%] xl:right-[8%]',
  'hidden xl:flex xl:top-[62%] xl:right-[4%]',
  'hidden lg:flex lg:top-[64%] lg:right-[21%] xl:top-[61%] xl:right-[31%] 2xl:right-[34%]',
  'top-[77%] left-[6%] md:top-[76%] md:left-[6%] xl:top-[75%] xl:left-[6%]',
  'hidden md:flex md:top-[73%] md:left-[26%] xl:top-[73%] xl:left-[33%] 2xl:top-[72%] 2xl:left-[35%]',
  'hidden lg:flex lg:top-[85%] lg:left-[14%] xl:top-[84%] xl:left-[13%]',
  'top-[85%] left-[25%] md:top-[82%] md:left-[38%] xl:top-[83%] xl:left-[29%]',
  'hidden md:flex md:top-[82%] md:left-[53%] xl:top-[86%] xl:left-[47.5%]',
  'top-[86%] right-[35%] md:top-[73%] md:right-[29%] md:left-auto xl:top-[74%] xl:right-[33%] 2xl:top-[73%] 2xl:right-[35%]',
  'hidden xl:flex xl:top-[84%] xl:right-[27%]',
  'hidden md:flex md:top-[82%] md:right-[16%] xl:top-[77%] xl:right-[17%]',
  'top-[77%] right-[22%] md:top-[73%] md:right-[5%] xl:top-[84%] xl:right-[10%]',
  'hidden xl:flex xl:top-[22%] xl:left-[47%] 2xl:top-[25%] 2xl:left-[47.5%]',
  'hidden xl:flex xl:top-[29%] xl:left-[15.5%] 2xl:top-[30%] 2xl:left-[21.5%]',
  'hidden xl:flex xl:top-[29%] xl:right-[15.5%] 2xl:top-[30%] 2xl:right-[21.5%]',
  'hidden lg:flex lg:top-[52%] lg:left-[11%] xl:top-[51%] xl:left-[18.5%] 2xl:top-[51%] 2xl:left-[24.5%]',
  'hidden lg:flex lg:top-[52%] lg:right-[11%] xl:top-[51%] xl:right-[18.5%] 2xl:top-[51%] 2xl:right-[24.5%]',
  'hidden lg:flex lg:top-[64%] lg:left-[6%] xl:top-[63%] xl:left-[18%] 2xl:top-[62%] 2xl:left-[23%]',
  'hidden lg:flex lg:top-[60%] lg:right-[7%] xl:top-[63%] xl:right-[18%] 2xl:top-[62%] 2xl:right-[23%]',
  'top-[75%] left-[42%] md:hidden xl:flex xl:top-[74%] xl:left-[47.5%] 2xl:top-[73%]',
  'hidden xl:flex xl:top-[64%] xl:left-[10.5%] 2xl:top-[64%] 2xl:left-[13%]',
  'hidden xl:flex xl:top-[42%] xl:right-[11.5%] 2xl:top-[46%] 2xl:right-[15%]',
];

/** 38 bare AI & engineering logos in a two-ring constellation for centered desktop hero sections. */
export const floatingWaveIcons: FloatingIconsHeroProps['icons'] = centeredPositions.map(
  (className, index) => ({
    id: index + 1,
    icon: orbitalBrandIcons[index % orbitalBrandIcons.length],
    className,
  }),
);

/** 54 borderless tech & developer logos for the desktop 9x6 split showcase grid. */
export const floatingSplitIcons: FloatingIconItem[] = gridBrandIcons.map((icon, index) => ({
  id: 200 + index + 1,
  icon,
  className: '',
}));

/** 29 evenly spaced borderless tech icons for the 6-column mobile showcase grid (keeps bottom-right corner free for floating chat FAB). */
export const floatingMobileIcons: FloatingIconItem[] = gridBrandIcons
  .slice(0, 29)
  .map((icon, index) => ({
    id: 300 + index + 1,
    icon,
    className: '',
  }));

export default function FloatingIconsHeroDemo() {
  return (
    <FloatingIconsHero
      title="A World of Innovation"
      subtitle="Explore a universe of possibilities with our platform, connecting you to the tools and technologies that shape the future."
      ctaText="Join the Revolution"
      ctaHref="#program-hero-title"
      icons={floatingWaveIcons}
    />
  );
}
