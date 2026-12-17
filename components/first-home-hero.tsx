import './first-home-hero.css';
import HeroBackgroundVideo from './hero-background-video';

export default function FirstHomeHero() {
  return (
    <section className="first-hero mec-wide-layout" aria-labelledby="first-hero-title">
      <div className="first-hero-stage">
        <div className="first-hero-main">
          <h1 id="first-hero-title" className="first-hero-headline">
            <span>India&apos;s first.</span>{' '}
            <span><em>AI-native</em> design.</span>
          </h1>
          <p className="first-hero-degree">B.Tech in Computer Science &amp; AI</p>
          <p className="first-hero-description">
            Build the skills to create the next generation of software and AI.
          </p>
        </div>
        <HeroBackgroundVideo />
      </div>
    </section>
  );
}
