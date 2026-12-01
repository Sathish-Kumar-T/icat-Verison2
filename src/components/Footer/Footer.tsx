import React, { useState } from 'react';
import { DisciplineKey } from '../../data/siteData';
import './Footer.css';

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
            <svg viewBox="0 0 36 36" width="22" height="22" fill="none" xmlns="<http://www.w3.org/2000/svg>">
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

export function Footer({ onJumpToDiscipline, onOpenApply }: FooterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleDiscipline = (cat: DisciplineKey) => {
    if (onJumpToDiscipline) {
      onJumpToDiscipline(cat);
    } else {
      const el = document.getElementById('programmes');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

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
    <footer className="icat-footer" id="footer">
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
              <button type="button" onClick={() => handleDiscipline('animation')}>Animation</button>
              <button type="button" onClick={() => handleDiscipline('animation')}>Visual Effects</button>
              <button type="button" onClick={() => handleDiscipline('animation')}>Visual Media</button>
              <button type="button" onClick={() => handleDiscipline('animation')}>
                Multimedia and Media Technology
              </button>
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
              <button type="button" onClick={() => handleDiscipline('games')}>Game Art and Design</button>
              <button type="button" onClick={() => handleDiscipline('games')}>Game Development</button>
              <button type="button" onClick={() => handleDiscipline('games')}>Game Programming</button>
              <button type="button" className="icat-link-accent" onClick={() => handleDiscipline('design')}>
                Graphic Design
              </button>
            </FooterLinkGroup>

            <FooterLinkGroup title="The ICAT Legacy">
              <a href="#hero">About ICAT</a>
              <a href="#alumni-stories">Alumni</a>
              <a href="#works">Student Works</a>
              <a href="#campuses">Events</a>
            </FooterLinkGroup>
          </div>

          {/* Column 4: Design & Space */}
          <div className="icat-footer-links">
            <FooterLinkGroup title="Design & Space">
              <button type="button" onClick={() => handleDiscipline('design')}>UI / UX Design</button>
              <button type="button" onClick={() => handleDiscipline('space')}>Photography</button>
              <button type="button" onClick={() => handleDiscipline('space')}>Interior Design</button>
              <button type="button" onClick={() => handleDiscipline('space')}>Fashion Design</button>
            </FooterLinkGroup>
          </div>

          {/* Column 5: Newsletter */}
          <div className="icat-footer-newsletter">
            <b>Get the ICAT newsletter</b>
            <p>Showcase dates, portfolio deadlines and open-day invites from all three campuses.</p>
            <form onSubmit={handleSubscribe} noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Your email address"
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
  );
}

export default Footer;
