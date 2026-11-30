import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { DisciplineKey } from '../../data/siteData';
import './Footer.css';

interface FooterProps {
  onJumpToDiscipline: (cat: DisciplineKey) => void;
  onOpenApply: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onJumpToDiscipline, onOpenApply }) => {
  return (
    <footer className="icat-footer text-white pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="space-y-4">
            <a href="#hero" className="inline-flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-icat-blue to-icat-violet flex items-center justify-center">
                <svg viewBox="0 0 36 36" className="w-5 h-5" fill="none" aria-hidden="true">
                  <rect x="4" y="6" width="6" height="24" rx="2" fill="#FFFFFF" />
                  <path
                    d="M15 18C15 11.3726 20.3726 6 27 6H31V12H27C23.6863 12 21 14.6863 21 18C21 21.3137 23.6863 24 27 24H31V30H27C20.3726 30 15 24.6274 15 18Z"
                    fill="#FFFFFF"
                  />
                  <circle cx="29" cy="18" r="3.5" fill="#EB2030" />
                </svg>
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight">ICAT</span>
            </a>
            <p className="text-sm text-white/60 leading-relaxed max-w-xs">
              India&apos;s premier college for Animation, Games, Design, and Digital Media.
            </p>
          </div>

          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-white/90 mb-4">
              Programmes
            </h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li>
                <button type="button" onClick={() => onJumpToDiscipline('animation')} className="hover:text-white transition-colors cursor-pointer">
                  Animation &amp; Screen
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToDiscipline('games')} className="hover:text-white transition-colors cursor-pointer">
                  Games
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToDiscipline('design')} className="hover:text-white transition-colors cursor-pointer">
                  Design &amp; Communication
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onJumpToDiscipline('space')} className="hover:text-white transition-colors cursor-pointer">
                  Space &amp; Lifestyle
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-white/90 mb-4">
              Campuses
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60 leading-relaxed">
              <li><strong className="text-white/90 font-semibold">Chennai:</strong> 153, Santhome High Rd, Mylapore</li>
              <li><strong className="text-white/90 font-semibold">Bengaluru:</strong> 42, Hosur Main Rd, Bommanahalli</li>
              <li><strong className="text-white/90 font-semibold">Hyderabad:</strong> Plot 18, Victoria Memorial Rd, Kothapet</li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-[0.18em] text-white/90 mb-4">
              Admissions
            </h4>
            <ul className="space-y-2.5 text-sm text-white/60">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-icat-accent" /> +91 95001 28555
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-icat-accent" /> admissions@icat.ac.in
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={onOpenApply}
                  className="text-xs font-semibold text-[#93C5FD] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Apply for 2026–27 &rarr;
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/45">
          <p>&copy; 2026 ICAT College of Design &amp; Media. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#hero" className="hover:text-white transition-colors">Privacy</a>
            <a href="#hero" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
