import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Cpu,
  Globe2,
  Lightbulb,
  Users,
  Wrench,
} from 'lucide-react';
import {
  CampusMeta,
  ProgrammeDetail,
} from '../../../data/programDetails';
import {
  DisciplineJourneyConfig,
  STUDIO_MENTORS,
} from '../../../data/programmeJourneyData';
import { SmartPhoto } from '../SmartMedia';
import './StudioExperience.css';

gsap.registerPlugin(ScrollTrigger);

interface StudioExperienceProps {
  detail: ProgrammeDetail;
  journey: DisciplineJourneyConfig;
  primaryCampus: CampusMeta;
}

const WORKFLOW_PIPELINE = [
  { step: '01', name: 'Idea', detail: 'Research, visual references & creative concept' },
  { step: '02', name: 'Design', detail: 'Storyboards, wireframes, look-dev & prototypes' },
  { step: '03', name: 'Production', detail: 'Hands-on lab execution in studio pipelines' },
  { step: '04', name: 'Review', detail: 'Faculty critiques & visiting industry mentor feedback' },
  { step: '05', name: 'Final Output', detail: 'Showreel-ready project & internship portfolio' },
] as const;

export const StudioExperience: React.FC<StudioExperienceProps> = ({
  detail,
  journey,
  primaryCampus,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.icat-jx-wf-node', {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.icat-jx-wf-track',
          start: 'top 86%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [detail.slug]);

  const pillars = [
    {
      icon: Lightbulb,
      title: 'Think creatively',
      copy: 'Concept development, visual observation, and narrative storytelling before software execution.',
    },
    {
      icon: Cpu,
      title: 'Work digitally',
      copy: `Daily hands-on lab practice using ${detail.tools.slice(0, 3).join(', ')} in real studio pipelines.`,
    },
    {
      icon: Globe2,
      title: 'Learn with experts',
      copy: 'Mentor critiques from practitioner faculty and guest workshops with international studio leaders.',
    },
    {
      icon: Users,
      title: 'Create together',
      copy: 'Cross-department team productions and real-world internships that mirror studio floors.',
    },
  ];

  return (
    <section ref={sectionRef} className="icat-jx-studio" id="experience">
      <div className="icat-jx-container">
        <div className="icat-jx-sec-head is-light">
          <span className="icat-jx-eyebrow">The ICAT Studio Workflow</span>
          <h2>{journey.studioHeadline}</h2>
          <p>
            Every term inside ICAT {primaryCampus.label} mirrors how professional creative studios
            take ideas from brief to final delivery.
          </p>
        </div>

        {/* Horizontal 5-Step Studio Workflow Sequence */}
        <div className="icat-jx-wf-track" aria-label="ICAT studio workflow sequence">
          {WORKFLOW_PIPELINE.map((node, idx) => (
            <div key={node.step} className="icat-jx-wf-node">
              <div className="icat-jx-wf-top">
                <span className="icat-jx-wf-num">{node.step}</span>
                {idx < WORKFLOW_PIPELINE.length - 1 && (
                  <ArrowRight size={14} className="icat-jx-wf-arrow" aria-hidden="true" />
                )}
              </div>
              <b>{node.name}</b>
              <p>{node.detail}</p>
            </div>
          ))}
        </div>

        {/* Visual Composition: 4 Studio Pillars + Authentic ICAT Studio & Campus Imagery */}
        <div className="icat-jx-studio-grid">
          <div className="icat-jx-pillars-grid icat-jx-tilt-group">
            {pillars.map(({ icon: Icon, title, copy }) => (
              <article key={title} className="icat-jx-pillar-card icat-jx-tilt-item">
                <span className="icat-jx-pillar-icon" aria-hidden="true">
                  <Icon size={17} />
                </span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>

          <div className="icat-jx-studio-photos">
            <div className="icat-jx-studio-photo-main icat-jx-arch-media">
              <SmartPhoto
                localSrc={detail.localImg}
                alt={`${detail.title} production lab at ICAT ${primaryCampus.label}`}
              />
              <span>{detail.title} Production Lab</span>
            </div>
            <div className="icat-jx-studio-photo-sub">
              <SmartPhoto
                localSrc={primaryCampus.localImg}
                fallbackSrc={detail.localImg}
                alt={`ICAT ${primaryCampus.label} campus studio environment`}
              />
              <span>ICAT {primaryCampus.label} Campus</span>
            </div>
          </div>
        </div>

        {/* What Each Software Helps Students Create (No Decorative Logo Wall) */}
        <div className="icat-jx-tools-purpose">
          <div className="icat-jx-tools-purpose-head">
            <Wrench size={15} aria-hidden="true" />
            <span>Studio Tools &amp; What You Create With Them</span>
          </div>
          <div className="icat-jx-tools-purpose-grid">
            {detail.tools.map((tool) => (
              <div key={tool} className="icat-jx-tool-purpose-card">
                <b>{tool}</b>
                <p>
                  {journey.toolPurposes[tool] ||
                    `Hands-on studio production, asset creation and portfolio finishing for ${detail.title.toLowerCase()}.`}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Visiting International Studio Mentors */}
        <div className="icat-jx-mentors-strip">
          <div className="icat-jx-mentors-strip-head">
            <span>Global Industry Workshops</span>
            <b>Learn from visiting professionals across leading studios</b>
          </div>
          <div className="icat-jx-mentors-list">
            {STUDIO_MENTORS.map((m) => (
              <div key={m.name} className="icat-jx-mentor-pill">
                <b>{m.name}</b>
                <span>
                  {m.role} &bull; {m.credit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
