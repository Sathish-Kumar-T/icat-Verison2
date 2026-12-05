import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DisciplineKey } from '../../data/siteData';
import './Footer.css';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onJumpToDiscipline?: (cat: DisciplineKey) => void;
  onOpenApply?: () => void;
}

interface FooterLinkGroupProps {
  title: string;
  children: React.ReactNode;
}

function FooterLinkGroup({ title, children }: FooterLinkGroupProps) {
  return (
    <div className="icat-footer-group">
      <h4 className="icat-footer-group-title">{title}</h4>
      <div className="icat-footer-group-links">{children}</div>
    </div>
  );
}

function FooterBrandLogo() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <a href="#hero" className="icat-footer-logo" aria-label="ICAT College of Design and Media Home">
      {!imgFailed ? (
        <img
          src="/assets/icat-logo.svg"
          alt="ICAT College of Design and Media"
          className="icat-footer-logo-img"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <span className="icat-footer-logo-lockup">
          <span className="icat-footer-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 36 36" width="22" height="22" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="4" y="6" width="6" height="24" rx="2" fill="#FFFFFF" />
              <path
                d="M15 18C15 11.3726 20.3726 6 27 6H31V12H27C23.6863 12 21 14.6863 21 18C21 21.3137 23.6863 24 27 24H31V30H27C20.3726 30 15 24.6274 15 18Z"
                fill="#FFFFFF"
              />
              <circle cx="29" cy="18" r="3.5" fill="#EB2030" />
            </svg>
          </span>
          <span className="icat-footer-logo-text">
            <strong>ICAT</strong>
            <small>Design &amp; Media</small>
          </span>
        </span>
      )}
    </a>
  );
}

function NewsletterBannerImage() {
  const [src, setSrc] = useState('/assets/footer/newsletter-banner.jpg');
  const fallback =
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85';

  return (
    <img
      src={src}
      alt="ICAT studio collaboration"
      loading="lazy"
      decoding="async"
      onError={() => {
        if (src !== fallback) setSrc(fallback);
      }}
    />
  );
}

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/school/icat-design-and-media-college/',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/icatdesignandmediacollege/',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@ICATDesignMediaCollege',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/ICATDesignandMediaCollege/',
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

export function Footer({ onOpenApply }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const revealWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  // Scroll-scrubbed curtain parallax reveal matching the Aspira reference video
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !revealWrapRef.current || !wordmarkRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { yPercent: 32, scale: 0.9, opacity: 0.35 },
        {
          yPercent: 6,
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: revealWrapRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        }
      );
    }, revealWrapRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <div className="icat-footer-shell" id="footer">
      {/* Main Footer Surface — Slides Up Like a Curtain Over the Pinned Reveal */}
      <footer className="icat-footer">
        <div className="icat-footer-glow icat-footer-glow--left" aria-hidden="true" />
        <div className="icat-footer-glow icat-footer-glow--right" aria-hidden="true" />

        <div className="icat-footer-container">
          <div className="icat-footer-grid">
            {/* Column 1: ICAT Logo + Campus Addresses */}
            <div className="icat-footer-address">
              <FooterBrandLogo />

              <p>
                <b>Chennai</b>
                <br />
                153, Santhome High Road,
                <br />
                Mylapore, Chennai 600 004
                <br />
                <a href="tel:04442934293">044 4293 4293</a>
              </p>

              <p>
                <b>Bengaluru</b>
                <br />
                424, Bommanahalli, Hosur Main Road,
                <br />
                Bengaluru 560 068
                <br />
                <a href="tel:08041107755">080 4110 7755</a>
              </p>

              <p>
                <b>Hyderabad</b>
                <br />
                Bahadurguda, Saroornagar, L.B. Nagar,
                <br />
                Hyderabad 500 074
                <br />
                <a href="tel:04024477755">040 24477 755</a>
              </p>
            </div>

            {/* Column 2: Animation & Screen + Admissions & Placements */}
            <div className="icat-footer-links">
              <FooterLinkGroup title="Animation & Screen">
                <a href="#/programs/animation?level=bachelor">Animation</a>
                <a href="#/programs/visual-effects?level=bachelor">Visual Effects</a>
                <a href="#/programs/visual-media?level=bachelor">Visual Media</a>
                <a href="#/programs/multimedia-and-media-technology?level=bachelor">
                  Multimedia and Media Technology
                </a>
              </FooterLinkGroup>

              <FooterLinkGroup title="Admissions & Placements">
                <a href="#admissions-cta">Admissions</a>
                {onOpenApply ? (
                  <button type="button" onClick={onOpenApply}>Admission Procedure</button>
                ) : (
                  <a href="#admissions-cta">Admission Procedure</a>
                )}
                <a href="#outcomes">Placements</a>
              </FooterLinkGroup>
            </div>

            {/* Column 3: Games & Design + The ICAT Legacy */}
            <div className="icat-footer-links">
              <FooterLinkGroup title="Games & Design">
                <a href="#/programs/game-art-and-design?level=bachelor">Game Art and Design</a>
                <a href="#/programs/game-design-and-development?level=bachelor">Game Development</a>
                <a href="#/programs/game-programming?level=bachelor">Game Programming</a>
                <a href="#/programs/graphic-design?level=bachelor" className="icat-link-accent">
                  Graphic Design
                </a>
              </FooterLinkGroup>

              <FooterLinkGroup title="The ICAT Legacy">
                <a href="#hero">About ICAT</a>
                <a href="#alumni-stories">Alumni</a>
                <a href="#works">Student Works</a>
                <a href="#news">Events</a>
              </FooterLinkGroup>
            </div>

            {/* Column 4: Design & Space */}
            <div className="icat-footer-links">
              <FooterLinkGroup title="Design & Space">
                <a href="#/programs/ui-ux-design?level=bachelor">UI / UX Design</a>
                <a href="#/programs/photography?level=bachelor">Photography</a>
                <a href="#/programs/interior-design?level=bachelor">Interior Design</a>
                <a href="#/programs/fashion-design?level=bachelor">Fashion Design</a>
              </FooterLinkGroup>
            </div>

            {/* Column 5: Newsletter Card + Follow Us Bar */}
            <div className="icat-footer-right-col">
              <div className="icat-footer-newsletter-card">
                <div className="icat-newsletter-media">
                  <NewsletterBannerImage />
                </div>

                <div className="icat-newsletter-body">
                  <b>Get the ICAT newsletter</b>
                  <p>Showcase dates, portfolio deadlines and open-day invites from all three campuses.</p>

                  <form className="icat-newsletter-form" onSubmit={handleSubscribe} noValidate>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status !== 'idle') setStatus('idle');
                      }}
                      placeholder="Enter your email"
                      aria-label="Email address"
                    />
                    <button type="submit">Subscribe</button>
                  </form>

                  {status === 'error' && (
                    <span className="icat-newsletter-msg icat-newsletter-msg--error">
                      Please enter a valid email address.
                    </span>
                  )}
                  {status === 'success' && (
                    <span className="icat-newsletter-msg icat-newsletter-msg--success">
                      Thanks for subscribing! We&apos;ll keep you updated.
                    </span>
                  )}
                </div>
              </div>

              <div className="icat-footer-follow-card">
                <span className="icat-follow-label">Follow us</span>
                <div className="icat-follow-icons" aria-label="ICAT social media">
                  {SOCIAL_LINKS.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icat-follow-icon-btn"
                      aria-label={item.name}
                      title={item.name}
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="icat-footer-copyright">
            <span>ICAT College of Design and Media. All rights reserved.</span>
            <div className="icat-footer-legal">
              <a href="#footer">Refund Policy</a>
              <a href="#footer">Privacy Policy</a>
              <a href="#footer">Terms and Conditions</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Aspira-Style Curtain Reveal Track */}
      <div ref={revealWrapRef} className="icat-footer-reveal-track" aria-hidden="true">
        <div className="icat-footer-reveal">
          <div className="icat-footer-reveal-mesh" />
          <div ref={wordmarkRef} className="icat-footer-reveal-wordmark">
            <span>icat</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
