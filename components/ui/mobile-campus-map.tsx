'use client';

import { useEffect, useRef } from 'react';

const campus = { lat: 12.9277504, lng: 79.9926235 };

type GoogleMap = object;
type GoogleMaps = {
  Map: new (element: HTMLElement, options: {
    center: typeof campus;
    zoom: number;
    mapTypeId: 'roadmap';
    disableDefaultUI: boolean;
    clickableIcons: boolean;
    keyboardShortcuts: boolean;
    gestureHandling: 'greedy';
  }) => GoogleMap;

};

type MapsWindow = Window & {
  google?: { maps?: GoogleMaps };
  mecGoogleMapsReady?: () => void;
  gm_authFailure?: () => void;
};

let mapsRequest: Promise<GoogleMaps> | undefined;

function loadMaps(key: string) {
  const browser = window as MapsWindow;
  if (browser.google?.maps?.Map) return Promise.resolve(browser.google.maps);

  mapsRequest ??= new Promise<GoogleMaps>((resolve, reject) => {
    const script = document.createElement('script');
    const params = new URLSearchParams({ key, callback: 'mecGoogleMapsReady', loading: 'async', v: 'quarterly' });
    const fail = () => {
      delete browser.mecGoogleMapsReady;
      script.remove();
      reject(new Error('Google Maps could not load.'));
    };
    browser.mecGoogleMapsReady = () => {
      delete browser.mecGoogleMapsReady;
      const maps = browser.google?.maps;
      if (maps?.Map) resolve(maps);
      else fail();
    };
    script.onerror = fail;
    script.src = `https://maps.googleapis.com/maps/api/js?${params}`;
    script.async = true;
    document.head.appendChild(script);
  }).catch((error: unknown) => {
    mapsRequest = undefined;
    throw error;
  });

  return mapsRequest;
}

export default function MobileCampusMap({
  apiKey,
  onReady,
  onFailure,
}: {
  apiKey: string;
  onReady: () => void;
  onFailure: () => void;
}) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    const browser = window as MapsWindow;
    const previousAuthFailure = browser.gm_authFailure;
    const handleAuthFailure = () => {
      previousAuthFailure?.();
      onFailure();
    };
    browser.gm_authFailure = handleAuthFailure;
    let cancelled = false;

    void loadMaps(apiKey).then((maps) => {
      if (cancelled) return;
      new maps.Map(element, {
        center: campus,
        zoom: element.clientWidth < 375 ? 15 : 16,
        mapTypeId: 'roadmap',
        disableDefaultUI: true,
        clickableIcons: false,
        keyboardShortcuts: false,
        gestureHandling: 'greedy',
      });
      onReady();
    }).catch(() => {
      if (!cancelled) onFailure();
    });

    return () => {
      cancelled = true;
      if (browser.gm_authFailure === handleAuthFailure) browser.gm_authFailure = previousAuthFailure;
    };
  }, [apiKey, onReady, onFailure]);

  return <div ref={container} className="campus-visit-native-map" aria-label="Madras Engineering College location map" />;
}
