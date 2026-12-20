import SiteVideoPlayer from '@/components/ui/site-video-player';
import { preload } from 'react-dom';
import { sitePath } from '@/lib/site-path';
import type { Metadata } from 'next';
import { homeMetadata } from '@/lib/seo';
import './globals.css';
import './dark-theme.css';
import './design-tokens.css';
import './typography.css';
import './motion.css';
import { Header1 } from '@/components/ui/header';
import Footer4 from '@/components/ui/footer-section-4';
import SiteMotionRuntime from '@/components/ui/site-motion-runtime';

export const metadata: Metadata = homeMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preload(sitePath('/fonts/inter-website-v2.woff2'), {
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
  });
  return (
    <html lang="en" style={{
      '--mec-hero-poster': `url(${sitePath('/images/campus-media/hero-poster-video.webp')})`,
      '--mec-og-image': `url(${sitePath('/og.png')})`,
    } as React.CSSProperties}>
      <head>
        <style>{`@font-face{font-family:Inter;font-style:normal;font-weight:100 900;font-display:swap;src:url("${sitePath('/fonts/inter-variable.woff2')}") format("woff2"),url("${sitePath('/fonts/inter-variable.ttf')}") format("truetype");unicode-range:U+00A1-00A2,U+00A4,U+00A6-00A8,U+00AA-00AC,U+00AF,U+00B1-00B6,U+00B8-00D6,U+00D8-00DF,U+00E1-00E8,U+00EA-00F6,U+00F8-0148,U+014A-01C3,U+01C5-0254,U+0256-027B,U+027E-0284,U+0286-0290,U+0292-02A4,U+02A6-0304,U+0306-030A,U+030C,U+030F,U+0313,U+0315,U+031B,U+0323,U+0326-0328,U+032C,U+0337-0338,U+0342-0343,U+0346-036F,U+0374-0376,U+037A-037F,U+0384-038A,U+038C,U+038E-03A1,U+03A3-03D7,U+03DC-03DD,U+03F0-03F6,U+03F9-03FA,U+03FC-0479,U+0480-049D,U+04A0-04FF,U+052F,U+0E3F,U+1D00,U+1D0D,U+1D1B,U+1D43,U+1D47-1D49,U+1D4D,U+1D4F-1D50,U+1D52,U+1D56-1D58,U+1D5B,U+1D62-1D65,U+1D9C,U+1DA0,U+1DBB,U+1DBF-1DF5,U+1DFC-1E9B,U+1E9D-1F15,U+1F18-1F1D,U+1F20-1F45,U+1F48-1F4D,U+1F50-1F57,U+1F59,U+1F5B,U+1F5D,U+1F5F-1F7D,U+1F80-1FB4,U+1FB6-1FC4,U+1FC6-1FD3,U+1FD6-1FDB,U+1FDD-1FEF,U+1FF2-1FF4,U+1FF6-1FFE,U+2000-2008,U+200A-200B,U+2012,U+2015-2017,U+201A-201B,U+201E-2021,U+2023-2025,U+2027,U+202F-2055,U+2057,U+205F,U+2070-2071,U+2074-208E,U+2090-209C,U+20A0-20AB,U+20AD-20AF,U+20B1-20B5,U+20B8,U+20BA,U+20BC-20BF,U+20DB-20DE,U+20E8,U+20F0,U+2100-2101,U+2103,U+2105-2106,U+2109,U+2113,U+2116-2117,U+211E-2121,U+2126,U+212A-212B,U+212E,U+2132,U+213B,U+214D,U+2150-217F,U+2183-2186,U+2189,U+2191,U+2193-2195,U+2198-2199,U+21A9-21AA,U+21B0-21B1,U+21B3-21B5,U+21BA-21BB,U+21D0,U+21D2,U+21D4,U+21DE-21DF,U+21E4-21E5,U+21E7,U+21EA,U+2202,U+2205-2206,U+220F,U+2211,U+221A,U+221E,U+222B,U+2236,U+2248,U+2260,U+2264-2265,U+2295-2298,U+2303-2305,U+2318,U+2325-2327,U+232B,U+2380,U+2387,U+238B,U+23CE-23CF,U+2423,U+2460-2468,U+24B6-24CF,U+24EA,U+25A0-25A2,U+25AA,U+25B2-25B3,U+25B6-25B7,U+25BA-25BD,U+25C0-25C1,U+25C4-25C7,U+25CA-25CB,U+25E6,U+25EF,U+2600,U+2606,U+263C,U+2661,U+2665,U+26A0,U+2713,U+2717,U+2756,U+2780-2788,U+27EF,U+27F5-27FA,U+2913,U+2A38,U+2B06,U+2B12-2B13,U+2B1C,U+2B24,U+2C7C,U+2C7F,U+2DFF,U+2E18,U+A69F,U+A7FF,U+A92E,U+E000,U+E002-E05E,U+E06A-E0BD,U+E0C8-E0CC,U+E0DC-E0E6,U+E0F3-E0F5,U+E106,U+E109-E10A,U+E10C-E10F,U+E111-E113,U+E117-E118,U+E121-E122,U+E124,U+E12A-E15E,U+E163,U+E1C3,U+E1D2-E1DF,U+E1E1-E2DC,U+EE01-EE07,U+EE09-EE0A,U+EE0C-EE12,U+EE14,U+EE17,U+EE1D-EE45,U+EE47-EE84,U+EE87-EED6,U+EED8-EEE1,U+F6C3,U+FEFF,U+1F12F-1F149,U+1F16A-1F16B,U+1F850,U+1F852}@font-face{font-family:Inter;font-style:normal;font-weight:100 900;font-display:swap;src:url("${sitePath('/fonts/inter-website-v2.woff2')}") format("woff2");unicode-range:U+0000,U+0020-007E,U+00A0,U+00A3,U+00A5,U+00A9,U+00AE,U+00B0,U+00B7,U+00D7,U+00E0,U+00E9,U+00F7,U+2009,U+2010-2011,U+2013-2014,U+2018-2019,U+201C-201D,U+2022,U+2026,U+20AC,U+20B9,U+2122,U+2190,U+2192,U+2196-2197,U+2212,U+25CF,U+2605,U+2764}`}</style>
      </head>
      <body>
        <div className="mec-landing min-h-screen bg-background text-foreground">
          <Header1 />
          {children}
          <Footer4 />
          <SiteVideoPlayer />
          <SiteMotionRuntime />
          <aside aria-label="Quick contact">
            <div className="mec-mobile-tnea">TNEA Code 1203</div>
            <a
              className="mec-whatsapp"
              href="https://wa.me/917002080020"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with Madras Engineering College on WhatsApp"
            >
              <svg className="mec-whatsapp-icon" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
                <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
              </svg>
              <i aria-hidden="true" />
            </a>
          </aside>
        </div>
      </body>
    </html>
  );
}
