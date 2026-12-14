import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import {
  PROGRAM_CAMPUSES,
  findProgrammeBySlug,
  getFirstAvailableLevel,
  isCampusId,
  isQualificationId,
  resolveSelectedRecord,
  type QualificationId,
} from '../data/programDetails';
import {
  buildYearWiseCurriculum,
  getDisciplineJourney,
} from '../data/programmeJourneyData';
import {
  JOURNEY_NAV_ITEMS,
  ProgrammeNavigation,
} from '../components/ProgrammeExperience/ProgrammeNavigation/ProgrammeNavigation';
import { ProgrammeHero } from '../components/ProgrammeExperience/ProgrammeHero/ProgrammeHero';
import { CreationTransformation } from '../components/ProgrammeExperience/CreationTransformation/CreationTransformation';
import { LearningJourney } from '../components/ProgrammeExperience/LearningJourney/LearningJourney';
import { StudioExperience } from '../components/ProgrammeExperience/StudioExperience/StudioExperience';
import { StudentShowcase } from '../components/ProgrammeExperience/StudentShowcase/StudentShowcase';
import { CareerPathways } from '../components/ProgrammeExperience/CareerPathways/CareerPathways';
import { ProgrammeAdmissions } from '../components/ProgrammeExperience/ProgrammeAdmissions/ProgrammeAdmissions';
import { ProgrammeClosingFAQ } from '../components/ProgrammeExperience/ProgrammeClosingFAQ/ProgrammeClosingFAQ';
import './ProgramPages.css';

gsap.registerPlugin(ScrollTrigger);

export interface ProgramPageProps {
  slug: string;
  initialLevel?: string | null;
  initialDegree?: string | null;
  campusSlug?: string;
  onOpenApply?: () => void;
}

function smoothScrollToId(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  const offset = window.innerWidth <= 768 ? 124 : 138;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
}

export const ProgramDetailPage: React.FC<ProgramPageProps> = ({
  slug,
  initialLevel,
  initialDegree,
  campusSlug,
  onOpenApply,
}) => {
  const detail = findProgrammeBySlug(slug);
  const [activeSection, setActiveSection] = useState<string>('discover');
  const pageRef = useRef<HTMLDivElement | null>(null);

  const activeLevel: QualificationId =
    detail && isQualificationId(initialLevel) && detail.offerings[initialLevel]
      ? initialLevel
      : detail
        ? getFirstAvailableLevel(detail)
        : 'bachelor';

  const normalizedCampus = campusSlug ? campusSlug.replace(/^in-/, '') : undefined;
  const resolvedCampusId = isCampusId(normalizedCampus) ? normalizedCampus : undefined;

  const offering = detail
    ? detail.offerings[activeLevel] ?? detail.offerings[getFirstAvailableLevel(detail)]!
    : undefined;

  const selectedRecord =
    detail && offering
      ? resolveSelectedRecord(detail, activeLevel, initialDegree, resolvedCampusId)
      : undefined;

  const journey = useMemo(
    () => getDisciplineJourney(detail?.slug || slug),
    [detail?.slug, slug]
  );

  // Sync page title & scroll top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveSection('discover');
    if (!selectedRecord) return;
    const prevTitle = document.title;
    document.title = `${selectedRecord.programmeName} (${selectedRecord.campus}) | ICAT College of Design & Media`;
    return () => {
      document.title = prevTitle;
    };
  }, [slug, initialLevel, initialDegree, campusSlug, selectedRecord]);

  // Homyz-inspired GSAP ScrollTrigger Choreography across all 8 Programme Journey beats
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Section headers
      gsap.utils.toArray<HTMLElement>('.icat-jx-sec-head').forEach((head) => {
        gsap.from(head, {
          y: 28,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: head,
            start: 'top 88%',
            once: true,
          },
        });
      });

      // 2. Tilt-and-spring card cascades (Creation stage tabs, Student Showcase bento, Career roles)
      gsap.utils.toArray<HTMLElement>('.icat-jx-tilt-group').forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>('.icat-jx-tilt-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 38,
          rotation: -3,
          scale: 0.95,
          opacity: 0,
          duration: 0.74,
          stagger: 0.08,
          ease: 'back.out(1.3)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 86%',
            once: true,
          },
        });
      });

      // 3. Arched window media reveals + gentle scroll parallax
      gsap.utils.toArray<HTMLElement>('.icat-jx-arch-media').forEach((arch) => {
        gsap.from(arch, {
          y: 40,
          scale: 0.94,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: arch,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // 4. Horizontal slide-in rows (Semesters, Timeline steps, FAQs)
      gsap.utils.toArray<HTMLElement>('.icat-jx-slide-group').forEach((group) => {
        const rows = group.querySelectorAll<HTMLElement>('.icat-jx-slide-item');
        if (!rows.length) return;
        gsap.from(rows, {
          x: 24,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 87%',
            once: true,
          },
        });
      });

      // 5. Closing Conversion Banner scale-up
      gsap.utils.toArray<HTMLElement>('.icat-jx-banner-scale').forEach((banner) => {
        gsap.from(banner, {
          y: 30,
          scale: 0.95,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: banner,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, [slug, activeLevel, selectedRecord?.campus]);

  // Track active section in sticky navigation
  useEffect(() => {
    const onScroll = () => {
      const offset = window.innerWidth <= 768 ? 165 : 185;
      let current: string = JOURNEY_NAV_ITEMS[0].id;
      for (const item of JOURNEY_NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDownloadBrochure = () => {
    if (!detail || !selectedRecord) return;
    const years = buildYearWiseCurriculum(detail, activeLevel, selectedRecord.duration);
    const lines = [
      'ICAT COLLEGE OF DESIGN & MEDIA — PROGRAMME OVERVIEW',
      '====================================================',
      `Programme: ${selectedRecord.programmeName}`,
      `Level: ${selectedRecord.level}`,
      `Campus: ICAT ${selectedRecord.campus}`,
      `Duration: ${selectedRecord.duration}`,
      `Awarding University: ${selectedRecord.awardingUniversity}`,
      `Eligibility: ${
        activeLevel === 'bachelor' ? '+2 or equivalent' : 'Undergraduate degree or equivalent'
      }`,
      '',
      'OVERVIEW',
      journey.heroHeadline,
      detail.intro,
      '',
      'YEAR-WISE CURRICULUM PROGRESSION',
      ...years.flatMap((y) => [
        `${y.yearTitle} — ${y.capabilityFocus}`,
        `  Semester 1: ${y.semesterOne.join(', ')}`,
        `  Semester 2: ${y.semesterTwo.join(', ')}`,
        `  Representative Output: ${y.studentOutput}`,
        '',
      ]),
      'STUDIO SOFTWARE & PIPELINE',
      detail.tools.join(', '),
      '',
      'CAREER OPPORTUNITIES',
      detail.careers.join(', '),
      '',
      'Admissions & Campus Contact: https://www.icat.ac.in',
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ICAT-${detail.slug}-${selectedRecord.campus.toLowerCase()}-brochure.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const structuredData = useMemo(() => {
    if (!detail || !selectedRecord) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'Course',
      name: selectedRecord.programmeName,
      description: detail.intro,
      educationalCredentialAwarded: selectedRecord.programmeName,
      provider: {
        '@type': 'CollegeOrUniversity',
        name: 'ICAT College of Design and Media',
        url: 'https://www.icat.ac.in',
      },
    };
  }, [detail, selectedRecord]);

  if (!detail || !offering || !selectedRecord) {
    return (
      <div className="icat-jx-page">
        <Navbar onOpenApply={onOpenApply} />
        <main className="icat-jx-container" style={{ padding: '96px 18px' }}>
          <span className="icat-jx-eyebrow">Programme not found</span>
          <h1>That programme is not in the current catalogue.</h1>
          <a href="#programmes" className="icat-jx-btn-primary">
            Back to Programmes
          </a>
        </main>
        <Footer onOpenApply={onOpenApply} />
      </div>
    );
  }

  const displayCampusIds =
    selectedRecord.campusIds.length > 0 ? selectedRecord.campusIds : offering.campuses;

  const primaryCampus =
    PROGRAM_CAMPUSES[displayCampusIds[0] || 'chennai'] || PROGRAM_CAMPUSES.chennai;

  return (
    <div ref={pageRef} className="icat-jx-page">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      <Navbar onOpenApply={onOpenApply} />

      {/* Slim Sticky Programme Navigation (Appears after Hero) */}
      <ProgrammeNavigation
        slug={detail.slug}
        activeLevel={activeLevel}
        selectedRecord={selectedRecord}
        allRecords={offering.records}
        activeSection={activeSection}
        onSelectSection={(id) => {
          setActiveSection(id);
          smoothScrollToId(id);
        }}
        onOpenApply={onOpenApply}
      />

      <main>
        {/* 01. The Hook: Enter the world of [Discipline] */}
        <ProgrammeHero
          detail={detail}
          journey={journey}
          activeLevel={activeLevel}
          selectedRecord={selectedRecord}
          allRecords={offering.records}
          onExplore={() => smoothScrollToId('discover')}
          onDownloadBrochure={handleDownloadBrochure}
        />

        {/* 02. The Possibility: See what you could create */}
        <CreationTransformation
          detail={detail}
          journey={journey}
          onContinueToJourney={() => smoothScrollToId('journey')}
        />

        {/* 03. The Transformation: Your year-wise journey from beginner to creator */}
        <LearningJourney
          detail={detail}
          journey={journey}
          activeLevel={activeLevel}
          selectedRecord={selectedRecord}
          onDownloadBrochure={handleDownloadBrochure}
        />

        {/* 04. The Experience: Step inside the ICAT creative studio */}
        <StudioExperience
          detail={detail}
          journey={journey}
          primaryCampus={primaryCampus}
        />

        {/* 05. The Achievement: Imagine your work here (Authentic Student Showcase) */}
        <StudentShowcase
          detail={detail}
          journey={journey}
          selectedRecord={selectedRecord}
          onOpenApply={onOpenApply}
        />

        {/* 06. The Destination: From classroom to creative industry */}
        <CareerPathways detail={detail} journey={journey} />

        {/* 07. The Decision: Everything you need to begin */}
        <ProgrammeAdmissions
          detail={detail}
          activeLevel={activeLevel}
          selectedRecord={selectedRecord}
          allRecords={offering.records}
          primaryCampus={primaryCampus}
          onDownloadBrochure={handleDownloadBrochure}
          onEnquireNow={() => smoothScrollToId('apply-enquire')}
        />

        {/* 08. The Action: Start creating your future + Compact 6-Question FAQ */}
        <ProgrammeClosingFAQ
          detail={detail}
          journey={journey}
          activeLevel={activeLevel}
          offering={offering}
          selectedRecord={selectedRecord}
          onOpenApply={onOpenApply}
          onDownloadBrochure={handleDownloadBrochure}
        />
      </main>

      <Footer onOpenApply={onOpenApply} />
    </div>
  );
};

export const ProgramOverviewPage = ProgramDetailPage;
export const ProgramCampusPage = ProgramDetailPage;
