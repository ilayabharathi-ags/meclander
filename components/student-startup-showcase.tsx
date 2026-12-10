'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { campusStudentQuotes } from '@/components/campus-life/campus-student-quotes';
import { campusVideos } from '@/lib/campus-videos';
import { sitePath } from '@/lib/site-path';
import { VideoPlayButton } from '@/components/ui/video-play-button';
import './student-startup-showcase.css';

const founderStory = campusStudentQuotes[1];

const stories = [
  {
    id: 'campusone',
    title: 'CampusOne',
    credit: 'MEC student product team',
    type: 'App launch',
    summary: 'See how a student team took a campus app from build to launch.',
    detail: 'CampusOne app',
    video: 'https://www.madrascollege.ac.in/bucket/popup-videos/campusone-app-launch.mp4',
    poster: 'https://www.madrascollege.ac.in/bucket/arun.avif',
    videoTitle: 'CampusOne app launch',
  },
  {
    id: 'entrepreneurship-club',
    title: 'Pitching like founders',
    credit: `${founderStory.name} · ${founderStory.course}`,
    type: 'Student story',
    summary: '“' + founderStory.quote + '”',
    detail: 'Entrepreneurship club',
    video: campusVideos[0].video,
    poster: campusVideos[0].poster,
    videoTitle: 'MEC Student Life clip',
  },
  {
    id: 'bootcamp',
    title: 'Vibe Coding Bootcamp',
    credit: 'MEC student builders',
    type: 'Workshop',
    summary: 'Go inside a hands-on coding bootcamp and see students build and try out ideas.',
    detail: 'Rapid prototyping',
    video: campusVideos[7].video,
    poster: campusVideos[7].poster,
    videoTitle: 'Vibe Coding Bootcamp highlights',
  },
];

export default function StudentStartupShowcase() {
  const [selected, setSelected] = useState(stories[0].id);
  const [playing, setPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const story = stories.find(({ id }) => id === selected) ?? stories[0];

  return (
    <section id="student-startups" className="student-startups" aria-labelledby="student-startups-title">
      <header className="student-startups__header">
        <div>
          <p className="type-eyebrow">Student startups</p>
          <h2 id="student-startups-title">Built by <span>MEC students.</span></h2>
        </div>
        <a href={sitePath('/startup')}>Explore startups <ArrowUpRight size={18} aria-hidden="true" /></a>
      </header>

      <div className="student-startups__layout">
        <figure className="student-startups__feature" aria-labelledby="student-startups-video">
          <div className="student-startups__screen">
            {playing && !videoFailed ? (
              <video
                key={story.id}
                src={story.video}
                poster={story.poster}
                aria-label={story.videoTitle}
                onError={() => setVideoFailed(true)}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <>
                <img src={story.poster} alt="" loading="lazy" />
                <VideoPlayButton
                  label={story.videoTitle}
                  onClick={() => {
                    setVideoFailed(false);
                    setPlaying(true);
                  }}
                />
                {videoFailed && <p role="status">Video unavailable. Press play to retry.</p>}
              </>
            )}
          </div>
          <figcaption id="student-startups-video"><Play size={14} aria-hidden="true" /> {story.videoTitle}</figcaption>
        </figure>

        <div className="student-startups__content">
          <div className="student-startups__details" aria-live="polite">
            <p className="type-eyebrow">{story.type}</p>
            <h3>{story.title}</h3>
            <p className="student-startups__credit">{story.credit}</p>
            <p className="student-startups__summary">{story.summary}</p>
            <dl>
              <dt>Project or activity</dt>
              <dd>{story.detail}</dd>
            </dl>
          </div>
          <ul className="student-startups__list" aria-label="Choose a startup story">
            {stories.map((item) => (
              <li key={item.id}>
                <button type="button" aria-pressed={item.id === selected} onClick={() => {
                  if (item.id === selected) return;
                  setSelected(item.id);
                  setPlaying(false);
                  setVideoFailed(false);
                }}>
                  <img src={item.poster} alt="" loading="lazy" />
                  <span>{item.title}<small>{item.type}</small></span>
                  <ArrowRight size={18} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
