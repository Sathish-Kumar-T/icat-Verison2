import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  FileEdit,
  MessageSquareText,
  Newspaper,
  PhoneCall,
  X,
} from 'lucide-react';
import './FloatingActionFab.css';

interface FloatingActionFabProps {
  onOpenApply: () => void;
  onScrollToTop: () => void;
}

export const FloatingActionFab: React.FC<FloatingActionFabProps> = ({
  onOpenApply,
  onScrollToTop,
}) => {
  const [open, setOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const jumpToSection = (sectionId: string) => {
    setOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    } else {
      window.location.hash = `#${sectionId}`;
    }
  };

  return (
    <div className="icat-fab-dock" aria-label="Quick contact, enquiry and news actions">
      {open && (
        <div
          className="icat-fab-backdrop"
          aria-hidden="true"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Expandable Action Stack */}
      <div className={`icat-fab-menu${open ? ' is-open' : ''}`} role="menu">
        <button
          type="button"
          role="menuitem"
          className="icat-fab-item"
          style={{ transitionDelay: open ? '0.09s' : '0s' }}
          onClick={() => jumpToSection('news')}
        >
          <span className="icat-fab-item-label">
            News &amp; Events
            <small>Highlights @ ICAT</small>
          </span>
          <span className="icat-fab-item-icon is-news" aria-hidden="true">
            <Newspaper size={17} />
          </span>
        </button>

        <button
          type="button"
          role="menuitem"
          className="icat-fab-item"
          style={{ transitionDelay: open ? '0.05s' : '0s' }}
          onClick={() => jumpToSection('campuses')}
        >
          <span className="icat-fab-item-label">
            Contact Us
            <small>Chennai · Blr · Hyd</small>
          </span>
          <span className="icat-fab-item-icon is-contact" aria-hidden="true">
            <PhoneCall size={17} />
          </span>
        </button>

        <button
          type="button"
          role="menuitem"
          className="icat-fab-item"
          style={{ transitionDelay: open ? '0.01s' : '0s' }}
          onClick={() => {
            setOpen(false);
            onOpenApply();
          }}
        >
          <span className="icat-fab-item-label">
            Enquire Now
            <small>Admissions 2027–28</small>
          </span>
          <span className="icat-fab-item-icon is-enquiry" aria-hidden="true">
            <FileEdit size={17} />
          </span>
        </button>
      </div>

      {/* Bottom Row: Compact Scroll-to-Top + Primary #1D4ED8 FAB Trigger */}
      <div className="icat-fab-controls">
        {showTop && (
          <button
            type="button"
            className="icat-fab-top-btn"
            onClick={onScrollToTop}
            aria-label="Scroll back to top"
            title="Back to top"
          >
            <ArrowUp size={17} aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          className={`icat-fab-trigger${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-label={open ? 'Close quick actions' : 'Open contact, enquiry and news menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <>
              <MessageSquareText size={18} aria-hidden="true" />
              <span className="icat-fab-trigger-text">Quick Connect</span>
              <span className="icat-fab-pulse-dot" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
