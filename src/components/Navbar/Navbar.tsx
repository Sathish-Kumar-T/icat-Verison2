import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  onOpenApply: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenApply }) => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={`site-header fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-icat-midnight/20 backdrop-blur-md ${
          scrolled ? 'is-scrolled' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#hero" className="flex items-center gap-3 group" aria-label="ICAT College Home">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-icat-blue to-icat-violet flex items-center justify-center shadow-lg shadow-icat-blue/25 group-hover:scale-105 transition-transform">
                <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
                  <rect x="4" y="6" width="6" height="24" rx="2" fill="#FFFFFF" />
                  <path
                    d="M15 18C15 11.3726 20.3726 6 27 6H31V12H27C23.6863 12 21 14.6863 21 18C21 21.3137 23.6863 24 27 24H31V30H27C20.3726 30 15 24.6274 15 18Z"
                    fill="#FFFFFF"
                  />
                  <circle cx="29" cy="18" r="3.5" fill="#EB2030" />
                </svg>
              </div>
              <div className="leading-tight">
                <span className="brand-title block font-display font-extrabold text-xl tracking-tight text-white transition-colors">
                  ICAT
                </span>
                <span className="brand-sub block text-[10px] font-medium uppercase tracking-[0.16em] text-white/75 transition-colors">
                  Design &amp; Media
                </span>
              </div>
            </a>

            <nav className="hidden md:flex items-center gap-8" aria-label="Primary Navigation">
              <a href="#programmes" className="nav-link text-sm font-medium text-white/90 hover:text-white transition-colors">Programmes</a>
              <a href="#outcomes" className="nav-link text-sm font-medium text-white/90 hover:text-white transition-colors">Outcomes</a>
              <a href="#works" className="nav-link text-sm font-medium text-white/90 hover:text-white transition-colors">Works</a>
              <a href="#campuses" className="nav-link text-sm font-medium text-white/90 hover:text-white transition-colors">Campuses</a>
            </nav>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onOpenApply}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-icat-red hover:bg-[#d11928] text-white text-sm font-semibold shadow-lg shadow-icat-red/25 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Apply Now</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                className="menu-btn md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/25 text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-[60]">
          <div
            className="absolute inset-0 bg-icat-midnight/75 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-white shadow-2xl flex flex-col p-6">
            <div className="flex items-center justify-between pb-5 border-b border-icat-line">
              <span className="font-display font-extrabold text-lg text-icat-dark">ICAT College</span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-xl bg-icat-sky text-icat-dark flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex flex-col gap-2 py-6 flex-1">
              {['programmes', 'outcomes', 'works', 'campuses'].map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={() => setDrawerOpen(false)}
                  className="px-4 py-3 rounded-xl text-base font-semibold capitalize text-icat-dark hover:bg-icat-sky hover:text-icat-blue"
                >
                  {id}
                </a>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                onOpenApply();
              }}
              className="w-full py-3.5 rounded-full bg-icat-red text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};
