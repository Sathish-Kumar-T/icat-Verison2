import { useCallback, useEffect, useRef, useState } from "react";
import "./VideoTestimonials.css";

type Testimonial = {
  id: number;
  name: string;
  programme: string;
  role: string;
  videoId: string;
  quote?: string;
};

// These are the five student testimonial videos embedded on the official ICAT website.
// The videos remain hosted by YouTube; this component plays them in an embedded player.
const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Karthikeyan",
    programme: "UG Media Technology",
    role: "CG Artist",
    videoId: "Q_uQwB8wZ0g",
    quote: "Taking me as an inspiration, my sister joined the same course at ICAT.",
  },
  {
    id: 2,
    name: "Jahnvi Sridhar",
    programme: "M.Sc Multimedia",
    role: "Graphic Designer",
    videoId: "u8r5sL_OOmQ",
    quote: "My sister & ICAT Alumni recommended me to join M.Sc @ ICAT.",
  },
  {
    id: 3,
    name: "Aishwarya Mohandas",
    programme: "UG Media Technology",
    role: "UI/UX Designer",
    videoId: "s0p6CkjrpXw",
    quote: "The whole college pushed me in the right way.",
  },
  {
    id: 4,
    name: "Abhinesh",
    programme: "PG VFX",
    role: "Motion Graphics Designer",
    videoId: "aHwPbxNokcw",
    quote: "The PG VFX course I chose at ICAT has laid the foundation of my life.",
  },
  {
    id: 5,
    name: "Srilakshmi",
    programme: "UG Fashion Design",
    role: "Designer",
    videoId: "G2BjXDc5rfo",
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
        <header className="icat-testimonials__heading">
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
          className="icat-testimonials__grid"
          ref={trackRef}
          onScroll={updateScrollState}
        >
          {testimonials.map((item) => (
            <article className="icat-video-card" key={item.id}>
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

        <div className="icat-testimonials__footer">
          <span>FIVE VOICES. FIVE CREATIVE JOURNEYS.</span><i />
        </div>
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
                title={`${activeVideo.name} — ICAT student testimonial`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="icat-video-modal__caption">
              <div>
                <h3>{activeVideo.name}</h3>
                <p>{activeVideo.programme}</p>
                {activeVideo.quote && (
                  <p className="icat-video-modal__quote">&ldquo;{activeVideo.quote}&rdquo;</p>
                )}
              </div>
              <span>{activeVideo.role}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
