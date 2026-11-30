import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { StudentWorkItem } from '../../data/siteData';
import { SmartImage } from '../SmartImage';

interface WorkLightboxProps {
  work: StudentWorkItem | null;
  onClose: () => void;
}

export const WorkLightbox: React.FC<WorkLightboxProps> = ({ work, onClose }) => {
  useEffect(() => {
    if (!work) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div className="fixed inset-0 z-[75] flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-icat-midnight/90 backdrop-blur-md" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl bg-icat-footer border border-white/15 rounded-3xl overflow-hidden shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="bg-black max-h-[65vh] overflow-hidden">
          <SmartImage
            localSrc={work.localImg}
            fallbackSrc={work.fallbackImg}
            alt={work.title}
            className="w-full h-full max-h-[65vh] object-cover"
          />
        </div>
        <div className="p-6 flex flex-wrap items-center justify-between gap-3 text-white">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#93C5FD]">
              {work.discipline}
            </span>
            <h3 className="font-display font-bold text-xl sm:text-2xl mt-0.5">{work.title}</h3>
          </div>
          <span className="text-xs font-medium text-white/65">{work.student}</span>
        </div>
      </div>
    </div>
  );
};
