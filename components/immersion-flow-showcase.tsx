'use client';

import Image from 'next/image';
import FlowArt, { FlowSection } from '@/components/ui/story-scroll';
import { sitePath } from '@/lib/site-path';
import './program-immersion-section.css';

export type EditorialMethodologyItem = {
  eyebrow: string;
  title: string;
  copy: string;
};

export type EditorialStatMetric = {
  value: string;
  label: string;
};

export type ImmersionFlowCard = {
  id: string;
  themeClass: string;
  ariaLabel: string;
  number: string;
  heading: string;
  headlineLine1: string;
  headlineLine2Prefix: string;
  headlineEmphasis: string;
  headlineSuffix?: string;
  photoSrc: string;
  photoAlt: string;
  photoPosition?: string;
  photoKicker: string;
  photoHeadline: string;
  midColumns: [EditorialMethodologyItem, EditorialMethodologyItem];
  ledgerFooterLabel: string;
  ledgerFooterValue: string;
  statA: {
    label: string;
    sublabel: string;
    value: string;
  };
  openStats: [
    EditorialStatMetric,
    EditorialStatMetric,
    EditorialStatMetric,
    EditorialStatMetric,
  ];
};

/**
 * Open, cardless editorial showcase combining documentary student photography with
 * Swiss-grid typography, hairline dividers, and institutional cohort metrics.
 */
export default function ImmersionFlowShowcase({
  cards,
  ariaLabel,
}: {
  cards: ImmersionFlowCard[];
  ariaLabel: string;
}) {
  return (
    <FlowArt fitTallPanels className="mec-immersion-art mec-wide-layout" aria-label={ariaLabel}>
      {cards.map((card) => (
        <FlowSection
          key={card.id}
          aria-label={card.ariaLabel}
          className={`mec-immersion-section ${card.themeClass} ${card.themeClass === "mec-immersion-section--white" ? "mec-light-section" : ""}`}
        >
          {/* Full-Width Editorial Header */}
          <div className="mec-imm-editorial-header">
            <p className="mec-imm-kicker-line">
              <span className="mec-imm-card-num">{card.number}</span>
              <span aria-hidden="true"> — </span>
              <span>{card.heading}</span>
            </p>

            <h2 className="mec-imm-heading">
              <span className="mec-imm-heading-line">{card.headlineLine1}</span>
              <span className="mec-imm-heading-line">
                {card.headlineLine2Prefix}{' '}
                <em className="mec-imm-em">{card.headlineEmphasis}</em>
                {card.headlineSuffix ? ` ${card.headlineSuffix}` : ''}
              </span>
            </h2>
          </div>

          {/* Asymmetric 44:56 Content Grid */}
          <div className="mec-imm-split">
            {/* Left 44%: Student Photograph Balanced to Content Height */}
            <div className="mec-imm-media">
              <Image
                src={sitePath(card.photoSrc)}
                alt={card.photoAlt}
                fill
                sizes="(max-width: 900px) 100vw, 44vw"
                className="object-cover"
                style={card.photoPosition ? { objectPosition: card.photoPosition } : undefined}
              />
              <div className="mec-imm-media-scrim" aria-hidden="true" />
              <div className="mec-imm-media-overlay">
                <span className="mec-imm-media-kicker">{card.photoKicker}</span>
                <p className="mec-imm-media-title">{card.photoHeadline}</p>
              </div>
            </div>

            {/* Right 56%: Open Editorial Flow Separated by Hairlines */}
            <div className="mec-imm-right-col">
              {/* Top Row: Primary Stat */}
              <div className="mec-imm-ed-top">
                <span className="mec-imm-ed-label">{card.statA.label}</span>
                <strong className="mec-imm-metric-xl">{card.statA.value}</strong>
                <p className="mec-imm-ed-sub">{card.statA.sublabel}</p>
              </div>

              {/* Middle Row: Side-by-Side Methodology Columns with Vertical Divider */}
              <div className="mec-imm-ed-mid">
                <div className="mec-imm-ed-col">
                  <span className="mec-imm-method-eyebrow">{card.midColumns[0].eyebrow}</span>
                  <h3 className="mec-imm-method-title">{card.midColumns[0].title}</h3>
                  <p className="mec-imm-method-copy">{card.midColumns[0].copy}</p>
                </div>

                <span className="mec-imm-ed-vrule" aria-hidden="true" />

                <div className="mec-imm-ed-col">
                  <span className="mec-imm-method-eyebrow">{card.midColumns[1].eyebrow}</span>
                  <h3 className="mec-imm-method-title">{card.midColumns[1].title}</h3>
                  <p className="mec-imm-method-copy">{card.midColumns[1].copy}</p>
                </div>
              </div>

              {/* Bottom Row: Open Horizontal Typography Statistics Strip */}
              <div className="mec-imm-ed-stats">
                {card.openStats.map((stat, idx) => (
                  <div key={`${stat.value}-${idx}`} className="mec-imm-ed-stat-cell">
                    <strong className="mec-imm-ed-stat-num">{stat.value}</strong>
                    <span className="mec-imm-ed-stat-lbl">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Transparent Editorial Technology Strip */}
          <div className="mec-imm-workflow-strip">
            <span className="mec-imm-workflow-label">{card.ledgerFooterLabel}</span>
            <span className="mec-imm-workflow-line" aria-hidden="true" />
            <span className="mec-imm-workflow-list">{card.ledgerFooterValue}</span>
          </div>
        </FlowSection>
      ))}
    </FlowArt>
  );
}
