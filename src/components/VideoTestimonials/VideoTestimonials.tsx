import { useCallback, useEffect, useRef, useState } from "react";
import "./VideoTestimonials.css";

type Testimonial = {
  id: number;
  name: string;
  programme: string;
  role: string;
  videoId: string;
};

// Five ICAT D2A (Dreamers to Achievers) alumni & industry leader interview videos.
// The videos remain hosted by YouTube; this component plays them in an embedded player.
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Arjun Reddy",
    programme: "Visual Effects (VFX) · 2009–2012",
    role: "Senior Manager – Video Editing, ACKO",
    videoId: "vkxM7glvLrk",
  },
  {
    id: 2,
    name: "Vineeth Krishnan",
    programme: "Visual Effects (VFX) · 2008–2011",
    role: "Art Director, EY GDS",
    videoId: "zyGR3PfwcMg",
  },
  {
    id: 3,
    name: "Amol Patil",
    programme: "Animation · 2011–2014",
    role: "Feature Film Director",
    videoId: "sI3VDm7B7O0",
  },
  {
    id: 4,
    name: "Sangeeta Mandal",
    programme: "Visual Effects (VFX) · 2012–2015",
    role: "Lead Motion Designer, Glance",
    videoId: "92xLrNCjmkg",
  },
  {
    id: 5,
    name: "Karthikeyan C K",
    programme: "PGD Visual Effects · 2012–2013",
    role: "Compositing & Lighting Supervisor, Studio56",
    videoId: "NO3BF7mDync",
  },
];

const youtubeThumbnail = (videoId: string) =>
  `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

const youtubeEmbed = (videoId: string) =>
  `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;

export default function VideoTestimonials() {
  const [activeVideo, setActiveVideo] = useState<Testimonial | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollLeft(track.scrollLeft > 4);
    setCanScrollRight(track.scrollLeft + track.clientWidth < track.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>(".icat-video-card");
    const step = firstCard ? firstCard.offsetWidth + 20 : 380;
    track.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  useEffect(() => {
    if (!activeVideo) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveVideo(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeVideo]);

  return (
    <section className="icat-testimonials" id="student-stories">
      <div className="icat-testimonials__container">
        <header className="icat-testimonials__heading reveal-up">
          <div className="icat-testimonials__intro">
            <span className="icat-testimonials__eyebrow">STUDENT STORIES</span>
            <h2>Their journey. <span>Their success.</span></h2>
            <p>
              Hear directly from ICAT alumni as they share their learning experiences
              and the creative careers they are building.
            </p>
          </div>
          <div className="icat-testimonials__nav" aria-label="Scroll student stories">
            <button
              type="button"
              className="icat-testimonials__nav-btn"
              onClick={() => scrollTrack(-1)}
              disabled={!canScrollLeft}
              aria-label="Previous stories"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M15 6l-6 6 6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              className="icat-testimonials__nav-btn"
              onClick={() => scrollTrack(1)}
              disabled={!canScrollRight}
              aria-label="Next stories"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M9 6l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </header>

        <div
          className="icat-testimonials__grid homyz-tilt-grid"
          ref={trackRef}
          onScroll={updateScrollState}
        >
          {testimonials.map((item) => (
            <article className="icat-video-card homyz-tilt-card" key={item.id}>
              <button
                className="icat-video-card__media"
                type="button"
                onClick={() => setActiveVideo(item)}
                aria-label={`Play testimonial from ${item.name}`}
              >
                <img
                  src={youtubeThumbnail(item.videoId)}
                  alt={`${item.name} video thumbnail`}
                  loading="lazy"
                />
                <span className="icat-video-card__play" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M9 6.8v10.4L17 12 9 6.8Z" fill="currentColor" />
                  </svg>
                </span>
                <span className="icat-video-card__watch">WATCH STORY</span>
              </button>
              <div className="icat-video-card__details">
                <h3>{item.name}</h3>
                <p className="icat-video-card__programme">{item.programme}</p>
                <div className="icat-video-card__placement">
                  <span>{item.role}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Curved SVG Bottom Wave Transition into Dark Campuses & Voices (#07122B) */}
      <div className="icat-testimonials__wave" aria-hidden="true">
        <svg viewBox="0 0 1440 96" fill="none" preserveAspectRatio="none">
          <defs>
            <pattern id="vtToCampusesBg" patternUnits="userSpaceOnUse" width="760" height="468">
              <image href="/assets/section-bg.jpg" x="0" y="0" width="760" height="468" preserveAspectRatio="xMidYMid slice" />
            </pattern>
          </defs>
          <path d="M0 32C480 105 960 -15 1440 58V96H0V32Z" fill="url(#vtToCampusesBg)" />
          <path d="M0 32C480 105 960 -15 1440 58V96H0V32Z" fill="rgba(7, 18, 43, 0.56)" />
        </svg>
      </div>

      {activeVideo && (
        <div
          className="icat-video-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeVideo.name} video testimonial`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveVideo(null);
          }}
        >
          <div className="icat-video-modal__panel">
            <button
              className="icat-video-modal__close"
              type="button"
              onClick={() => setActiveVideo(null)}
              aria-label="Close video"
            >
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="m6 6 12 12M18 6 6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <div className="icat-video-modal__player">
              <iframe
                src={youtubeEmbed(activeVideo.videoId)}
                title={`${activeVideo.name} — ICAT alumni testimonial`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
