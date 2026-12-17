'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, LocateFixed, Minus, Plus } from 'lucide-react';

import MobileCampusMap from './mobile-campus-map';

const DEFAULT_ZOOM_INDEX = 4;
const ZOOM_DISTANCES = [486.085, 972.171, 1944.3423084367525, 3888.685, 7777.369, 15554.738];

const buildEmbedMapUrl = (distance: number) =>
  `https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d${distance}!2d79.9930388!3d12.9279806!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f3544431624d%3A0x8224096f361e724c!2sMadras%20Engineering%20College!5e0!3m2!1sen!2sin!4v1796479407127!5m2!1sen!2sin`;

const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Madras+Engineering+College+Vellarai+Tamil+Nadu';

/**
 * Full-width interactive dark-themed Google Maps campus hero with hover and button zoom controls.
 */
export default function CampusLocationMap({ mapsApiKey }: { mapsApiKey?: string }) {
  const [mobile, setMobile] = useState(false);
  const [nativeMap, setNativeMap] = useState<'loading' | 'ready' | 'failed'>('loading');
  const mapReady = useCallback(() => setNativeMap('ready'), []);
  const mapFailed = useCallback(() => setNativeMap('failed'), []);
  const useNativeMap = mobile && Boolean(mapsApiKey) && nativeMap !== 'failed';

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)');
    const sync = () => setMobile(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const [zoomIndex, setZoomIndex] = useState(DEFAULT_ZOOM_INDEX);
  const [mapVersion, setMapVersion] = useState(0);
  const [hasPanned, setHasPanned] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleWindowBlur = () => {
      if (document.activeElement === iframeRef.current) {
        setHasPanned(true);
      }
    };

    const section = sectionRef.current;
    const handleEnter = () => setIsHovered(true);
    const handleLeave = () => setIsHovered(false);

    section?.addEventListener('mouseenter', handleEnter);
    section?.addEventListener('mouseleave', handleLeave);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      section?.removeEventListener('mouseenter', handleEnter);
      section?.removeEventListener('mouseleave', handleLeave);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, []);

  const handleZoomIn = () => {
    setZoomIndex((prev) => Math.max(0, prev - 1));
    setHasPanned(false);
  };

  const handleZoomOut = () => {
    setZoomIndex((prev) => Math.min(ZOOM_DISTANCES.length - 1, prev + 1));
    setHasPanned(false);
  };

  const handleReset = () => {
    setZoomIndex(DEFAULT_ZOOM_INDEX);
    setMapVersion((prev) => prev + 1);
    setHasPanned(false);
  };

  const embedUrl = buildEmbedMapUrl(ZOOM_DISTANCES[zoomIndex]);

  return (
    <section
      ref={sectionRef}
      className="campus-visit mec-wide-layout"
      data-panned={hasPanned ? 'true' : 'false'}
      data-hovered={isHovered ? 'true' : 'false'}
      aria-labelledby="campus-location-heading"
    >
      <div className="campus-visit-inner">
        <div className="campus-visit-copy">
          <p className="home-section-label">VISIT MEC</p>
          <h2 id="campus-location-heading">
            Come for a visit.<br />
            <span className="campus-visit-highlight">See the possibilities.</span>
          </h2>
          <a
            className="mec-hero-apply campus-visit-cta"
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
          >
            Get directions <ArrowUpRight aria-hidden="true" />
          </a>
          <span className="campus-visit-region" aria-hidden="true">
            CHENNAI
          </span>
        </div>
      </div>

      <div className="campus-visit-map-layer">
        {useNativeMap && mapsApiKey && (
          <MobileCampusMap apiKey={mapsApiKey} onReady={mapReady} onFailure={mapFailed} />
        )}
        {(!useNativeMap || nativeMap !== 'ready') && <iframe
          ref={iframeRef}
          key={mapVersion}
          src={embedUrl}
          title="Madras Engineering College location map"
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="campus-visit-iframe"
        />}
      </div>

      <div className="campus-visit-scrim" aria-hidden="true" />

      <div className="campus-visit-controls" aria-label="Map zoom controls">
        <button
          type="button"
          className="campus-visit-zoom-btn"
          onClick={handleZoomIn}
          disabled={zoomIndex === 0}
          aria-label="Zoom in map"
          title="Zoom in"
        >
          <Plus size={16} aria-hidden="true" />
        </button>
        <button
          type="button"
          className="campus-visit-zoom-btn"
          onClick={handleZoomOut}
          disabled={zoomIndex === ZOOM_DISTANCES.length - 1}
          aria-label="Zoom out map"
          title="Zoom out"
        >
          <Minus size={16} aria-hidden="true" />
        </button>
        {(hasPanned || zoomIndex !== DEFAULT_ZOOM_INDEX) ? (
          <button
            type="button"
            className="campus-visit-zoom-btn"
            onClick={handleReset}
            aria-label="Re-center map on Madras Engineering College"
            title="Re-center on MEC"
          >
            <LocateFixed size={15} aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div className="campus-visit-attribution">
        <span>Map data © </span>
        <a
          href="https://www.google.com/intl/en_in/help/terms_maps/"
          target="_blank"
          rel="noreferrer"
        >
          Google
        </a>
      </div>
    </section>
  );
}
