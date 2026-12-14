import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { STUDENT_WORKS, StudentWorkItem } from '../../../data/siteData';
import {
  CampusQualificationRecord,
  ProgrammeDetail,
} from '../../../data/programDetails';
import { DisciplineJourneyConfig } from '../../../data/programmeJourneyData';
import { SmartPhoto } from '../SmartMedia';
import './StudentShowcase.css';

interface StudentShowcaseProps {
  detail: ProgrammeDetail;
  journey: DisciplineJourneyConfig;
  selectedRecord: CampusQualificationRecord;
  onOpenApply?: () => void;
}

export interface ShowcaseProjectCard {
  id: string;
  indexLabel: string;
  title: string;
  studentName: string;
  graduationYear: string;
  category: string;
  summary: string;
  processSteps: [string, string, string];
  toolsUsed: string[];
  localSrc: string;
  fallbackSrc: string;
}

function readWorkField(item: StudentWorkItem, keys: string[]): string {
  const rec = item as unknown as Record<string, unknown>;
  for (const key of keys) {
    const val = rec[key];
    if (typeof val === 'string' && val.trim()) return val.trim();
  }
  return '';
}

export const StudentShowcase: React.FC<StudentShowcaseProps> = ({
  detail,
  journey,
  selectedRecord,
  onOpenApply,
}) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Prioritise actual STUDENT_WORKS from siteData.ts matched to the active programme
  const projects: ShowcaseProjectCard[] = useMemo(() => {
    const slugTokens = detail.slug
      .split('-')
      .filter((t) => t.length > 2 && t !== 'and');

    const matchesDiscipline = (item: StudentWorkItem) => {
      const hay = `${item.discipline ?? ''} ${item.filter ?? ''} ${readWorkField(item, [
        'category',
        'programme',
      ])} ${item.title ?? ''}`.toLowerCase();
      return slugTokens.some((tok) => hay.includes(tok));
    };

    const matched = STUDENT_WORKS.filter(matchesDiscipline);
    const others = STUDENT_WORKS.filter((w) => !matchesDiscipline(w));
    const ordered = [...matched, ...others].slice(0, 5);

    if (ordered.length > 0) {
      return ordered.map((item, idx) => {
        const studentName =
          readWorkField(item, ['student', 'author', 'studentName', 'creator']) ||
          `ICAT ${selectedRecord.campus} Student`;
        const gradYear =
          readWorkField(item, ['year', 'batch', 'graduationYear']) || '2025';
        const category = item.discipline || readWorkField(item, ['category']) || detail.title;

        return {
          id: `${detail.slug}-showcase-${idx}`,
          indexLabel: `0${idx + 1}`,
          title: item.title,
          studentName,
          graduationYear: gradYear,
          category,
          summary:
            readWorkField(item, ['description', 'summary']) ||
            `Original student creation developed inside ICAT ${selectedRecord.campus}'s production studios as part of the ${selectedRecord.programmeName} portfolio pipeline.`,
          processSteps: [
            `Concept & Pre-Production: Visual research, storyboard & ${
              detail.craft[0] || 'studio foundations'
            }`,
            `Studio Production: Crafted in ${
              detail.tools[idx % detail.tools.length] || detail.tools[0]
            } with faculty mentor critiques`,
            'Final Showcase: Presented at ICAT’s annual Graduate Showcase to visiting studios',
          ] as [string, string, string],
          toolsUsed: detail.tools.slice(0, 4),
          localSrc: item.localImg,
          fallbackSrc: detail.localImg,
        };
      });
    }

    return detail.works.map((work, idx) => ({
      id: `${detail.slug}-work-${idx}`,
      indexLabel: `0${idx + 1}`,
      title: work,
      studentName: `ICAT ${selectedRecord.campus} Studio`,
      graduationYear: '2025',
      category: detail.title,
      summary: `Developed end-to-end inside ICAT ${selectedRecord.campus}'s studios with practitioner mentor reviews.`,
      processSteps: [
        `Concept & Study: Visual exploration & ${detail.craft[0] || 'foundations'}`,
        `Production: Built in ${detail.tools[idx % detail.tools.length] || detail.tools[0]}`,
        `Final Outcome: Showreel-ready ${work.toLowerCase()}`,
      ] as [string, string, string],
      toolsUsed: detail.tools.slice(0, 4),
      localSrc: detail.localImg,
      fallbackSrc: detail.localImg,
    }));
  }, [detail, selectedRecord]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight')
        setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % projects.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) =>
          prev === null ? 0 : (prev - 1 + projects.length) % projects.length
        );
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIdx, projects.length]);

  const activeProject = lightboxIdx !== null ? projects[lightboxIdx] : null;

  return (
    <section className="icat-jx-showcase" id="projects">
      <div className="icat-jx-container">
        <div className="icat-jx-showcase-head">
          <div className="icat-jx-sec-head" style={{ marginBottom: 0 }}>
            <span className="icat-jx-eyebrow">
              Made at ICAT &bull; Student Showcase
            </span>
            <h2>Your ideas deserve to be seen.</h2>
            <p>{journey.showcaseSubcopy}</p>
          </div>

          <a href="#student-works" className="icat-jx-showcase-all-link">
            <span>Student Showcase</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        {/* Asymmetric Editorial Bento Mosaic (Lumna + Behance Inspired) */}
        <div className="icat-jx-bento-mosaic icat-jx-tilt-group">
          {projects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className={`icat-jx-bento-tile icat-jx-tilt-item${idx === 0 ? ' is-featured' : ''}${
                idx === 4 ? ' is-wide' : ''
              }`}
              aria-label={`Open project showcase for ${project.title} by ${project.studentName}`}
            >
              <SmartPhoto
                localSrc={project.localSrc}
                fallbackSrc={project.fallbackSrc}
                alt={`${project.title} — ${project.category}`}
              />
              <div className="icat-jx-bento-scrim" aria-hidden="true" />

              <div className="icat-jx-bento-top">
                <span className="icat-jx-bento-cat">{project.category}</span>
                <span className="icat-jx-bento-zoom" aria-hidden="true">
                  <Expand size={14} />
                </span>
              </div>

              <div className="icat-jx-bento-meta">
                <h3>{project.title}</h3>
                <p>
                  {project.studentName} &bull; Class of {project.graduationYear}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Expandable Lightbox Modal */}
      {activeProject && lightboxIdx !== null && (
        <div
          className="icat-jx-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} project preview`}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setLightboxIdx(null);
          }}
        >
          <div className="icat-jx-lightbox-panel">
            <button
              type="button"
              className="icat-jx-lightbox-close"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close project preview"
            >
              <X size={18} aria-hidden="true" />
            </button>

            <div className="icat-jx-lightbox-grid">
              <div className="icat-jx-lightbox-media">
                <SmartPhoto
                  localSrc={activeProject.localSrc}
                  fallbackSrc={activeProject.fallbackSrc}
                  alt={activeProject.title}
                />

                <div className="icat-jx-lightbox-nav">
                  <button
                    type="button"
                    aria-label="Previous project"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + projects.length) % projects.length)
                    }
                  >
                    <ChevronLeft size={18} aria-hidden="true" />
                  </button>
                  <span>
                    {activeProject.indexLabel} / 0{projects.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next project"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % projects.length)}
                  >
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="icat-jx-lightbox-body">
                <span className="icat-jx-eyebrow">{activeProject.category}</span>
                <h3>{activeProject.title}</h3>
                <p className="icat-jx-lb-credit">
                  {activeProject.studentName} &bull; Class of {activeProject.graduationYear}
                </p>
                <p className="icat-jx-lb-summary">{activeProject.summary}</p>

                <div className="icat-jx-lb-process">
                  <span>Process → Production → Final Showcase</span>
                  <ol>
                    {activeProject.processSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="icat-jx-lb-tools">
                  {activeProject.toolsUsed.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <button
                  type="button"
                  className="icat-jx-btn-primary"
                  onClick={() => {
                    setLightboxIdx(null);
                    onOpenApply?.();
                  }}
                >
                  <span>Start building your portfolio</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
