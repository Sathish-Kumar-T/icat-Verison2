import React, { useState } from 'react';
import { ArrowDown, CheckCircle2, Layers, Sparkles } from 'lucide-react';
import { ProgrammeDetail } from '../../../data/programDetails';
import { DisciplineJourneyConfig } from '../../../data/programmeJourneyData';
import { SmartPhoto } from '../SmartMedia';
import './CreationTransformation.css';

interface CreationTransformationProps {
  detail: ProgrammeDetail;
  journey: DisciplineJourneyConfig;
  onContinueToJourney: () => void;
}

export const CreationTransformation: React.FC<CreationTransformationProps> = ({
  detail,
  journey,
  onContinueToJourney,
}) => {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const stages = journey.creationStages;
  const activeStage = stages[activeStageIdx] || stages[0];
  const progressPercent = ((activeStageIdx + 1) / stages.length) * 100;

  return (
    <section className="icat-jx-transform" id="discover">
      <div className="icat-jx-container">
        <div className="icat-jx-sec-head">
          <span className="icat-jx-eyebrow">From an idea to the screen</span>
          <h2>{journey.transformHeadline}</h2>
          <p>{journey.transformSubcopy}</p>
        </div>

        {/* Progress Bar Track */}
        <div className="icat-jx-progress-rail" aria-hidden="true">
          <div
            className="icat-jx-progress-fill"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Interactive Stage Selector Tabs (Swipeable on mobile, 4-column on desktop) */}
        <div
          className="icat-jx-stage-tabs icat-jx-tilt-group"
          role="tablist"
          aria-label="Production transformation stages"
        >
          {stages.map((stage, idx) => {
            const isSelected = idx === activeStageIdx;
            const isCompleted = idx < activeStageIdx;
            return (
              <button
                key={stage.num}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`icat-jx-stage-tab icat-jx-tilt-item${isSelected ? ' is-active' : ''}${
                  isCompleted ? ' is-done' : ''
                }`}
                onClick={() => setActiveStageIdx(idx)}
              >
                <span className="icat-jx-stage-tab-tag">{stage.tag}</span>
                <strong>{stage.title}</strong>
              </button>
            );
          })}
        </div>

        {/* Interactive Visual Transformation Showcase Card */}
        <div className="icat-jx-transform-stage" role="tabpanel">
          <div
            className={`icat-jx-transform-viewport is-mode-${activeStage.layerMode}`}
          >
            <SmartPhoto
              localSrc={detail.localImg}
              alt={`${activeStage.title} — ${detail.title}`}
            />
            <div className="icat-jx-viewport-overlay" aria-hidden="true" />

            {/* Interactive Layer Overlay Visualising the Stage Transformation */}
            {activeStage.layerMode === 'wireframe' && (
              <div className="icat-jx-viewport-grid-overlay" aria-hidden="true" />
            )}
            {activeStage.layerMode === 'sculpt' && (
              <div className="icat-jx-viewport-topology-overlay" aria-hidden="true" />
            )}
            {activeStage.layerMode === 'rig' && (
              <div className="icat-jx-viewport-rig-overlay" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            )}

            <div className="icat-jx-viewport-badges">
              <span className="icat-jx-vp-pill">
                <Layers size={13} aria-hidden="true" />
                <span>{activeStage.tag}</span>
              </span>
              <span className="icat-jx-vp-tool">{activeStage.primaryTool}</span>
            </div>

            <div className="icat-jx-viewport-bottom">
              <span>Stage {activeStage.num} Output</span>
              <b>{activeStage.deliverable}</b>
            </div>
          </div>

          <div className="icat-jx-transform-detail">
            <span className="icat-jx-detail-step">{activeStage.tag}</span>
            <h3>{activeStage.title}</h3>
            <p className="icat-jx-detail-subtitle">{activeStage.subtitle}</p>
            <p className="icat-jx-detail-desc">{activeStage.description}</p>

            <div className="icat-jx-detail-outcome">
              <CheckCircle2 size={16} aria-hidden="true" />
              <div>
                <span>What you create at this stage</span>
                <b>{activeStage.deliverable}</b>
              </div>
            </div>

            <div className="icat-jx-detail-step-nav">
              {stages.map((s, idx) => (
                <button
                  key={s.num}
                  type="button"
                  aria-label={`View ${s.tag}`}
                  className={`icat-jx-dot-btn${idx === activeStageIdx ? ' is-active' : ''}`}
                  onClick={() => setActiveStageIdx(idx)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Emotional Bridge Prompt into Section 03 */}
        <div className="icat-jx-bridge-prompt">
          <div className="icat-jx-bridge-text">
            <Sparkles size={16} aria-hidden="true" />
            <span>Now imagine learning to create all of this.</span>
          </div>
          <button
            type="button"
            className="icat-jx-bridge-btn"
            onClick={onContinueToJourney}
          >
            <span>See your year-by-year path</span>
            <ArrowDown size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
