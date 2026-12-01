import { useEffect, useRef, useState } from "react";
import "./VideoTestimonials.css";

type Testimonial = {
  id: number;
  name: string;
  programme: string;
  role: string;
  company: string;
  video: string;
  poster: string;
};

const testimonials: Testimonial[] = [
  { id: 1, name: "Student Name 01", programme: "B.Sc. Visual Communication", role: "3D Artist", company: "Company Name", video: "/assets/videos/testimonials/student-01.mp4", poster: "/assets/images/testimonials/student-01.jpg" },
  { id: 2, name: "Student Name 02", programme: "B.Sc. Animation", role: "Animator", company: "Company Name", video: "/assets/videos/testimonials/student-02.mp4", poster: "/assets/images/testimonials/student-02.jpg" },
  { id: 3, name: "Student Name 03", programme: "B.Sc. Game Design", role: "Game Artist", company: "Company Name", video: "/assets/videos/testimonials/student-03.mp4", poster: "/assets/images/testimonials/student-03.jpg" },
  { id: 4, name: "Student Name 04", programme: "B.Sc. UI/UX Design", role: "UI/UX Designer", company: "Company Name", video: "/assets/videos/testimonials/student-04.mp4", poster: "/assets/images/testimonials/student-04.jpg" },
  { id: 5, name: "Student Name 05", programme: "B.Sc. Visual Effects", role: "Compositor", company: "Company Name", video: "/assets/videos/testimonials/student-05.mp4", poster: "/assets/images/testimonials/student-05.jpg" },
];

export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState<Testimonial | null>(null);
  const playerRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!activeVideo) return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeVideo]);

  useEffect(() => {
    const player = playerRef.current;
    if (!activeVideo || !player) return;
    player.play().catch(() => {});
    return () => player.pause();
  }, [activeVideo]);

  return (
    <section className="icat-testimonials" id="student-stories">
      <div className="icat-testimonials__container">
        <header className="icat-testimonials__heading">
          <div className="icat-testimonials__intro">
            <span className="icat-testimonials__eyebrow">STUDENT STORIES</span>
            <h2>Their journey. <span>Their success.</span></h2>
            <p>Hear directly from ICAT students as they share their learning experience and the creative careers they are building.</p>
          </div>
          <div className="icat-testimonials__count"><strong>05</strong><span>Real stories</span></div>
        </header>

        <div className="icat-testimonials__grid">
          {testimonials.map((item, index) => (
            <article className="icat-video-card" key={item.id}>
              <button className="icat-video-card__media" type="button" onClick={() => setActiveVideo(item)} aria-label={`Play testimonial from ${item.name}`}>
                <img src={item.poster} alt={`${item.name} testimonial`} loading="lazy" />
                <span className="icat-video-card__number">{String(index + 1).padStart(2, "0")}</span>
                <span className="icat-video-card__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none"><path d="M9 6.8v10.4L17 12 9 6.8Z" fill="currentColor" /></svg>
                </span>
                <span className="icat-video-card__watch">WATCH STORY</span>
              </button>
              <div className="icat-video-card__details">
                <h3>{item.name}</h3>
                <p className="icat-video-card__programme">{item.programme}</p>
                <div className="icat-video-card__placement"><span>{item.role}</span><i /><span>{item.company}</span></div>
              </div>
            </article>
          ))}
        </div>

        <div className="icat-testimonials__footer"><span>FIVE VOICES. FIVE CREATIVE JOURNEYS.</span><i /></div>
      </div>

      {activeVideo && (
        <div className="icat-video-modal" role="dialog" aria-modal="true" aria-label={`${activeVideo.name} video testimonial`} onMouseDown={(e) => { if (e.target === e.currentTarget) setActiveVideo(null); }}>
          <div className="icat-video-modal__panel">
            <button className="icat-video-modal__close" type="button" onClick={() => setActiveVideo(null)} aria-label="Close video">
              <svg viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
            <div className="icat-video-modal__player">
              <video ref={playerRef} src={activeVideo.video} poster={activeVideo.poster} controls playsInline preload="metadata" autoPlay>
                Your browser does not support HTML video.
              </video>
            </div>
            <div className="icat-video-modal__caption">
              <div><h3>{activeVideo.name}</h3><p>{activeVideo.programme}</p></div>
              <span>{activeVideo.role} · {activeVideo.company}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
