import React, { useRef, useState } from 'react';
import './FlipCard.css';

export interface FlipCardProps {
  front: React.ReactNode;
  back: React.ReactNode;
  axis?: 'x' | 'y';
  flipOnHover?: boolean;
  flipOnClick?: boolean;
  tilt?: boolean;
  tiltMax?: number;
  glare?: boolean;
  glareOpacity?: number;
  hoverScale?: number;
  perspective?: number;
  width?: number | string;
  height?: number | string;
  radius?: number;
  background?: string;
  color?: string;
  shadow?: boolean;
  shadowColor?: string;
  shadowOpacity?: number;
  className?: string;
  onFlipChange?: (flipped: boolean) => void;
}

export const FlipCard: React.FC<FlipCardProps> = ({
  front,
  back,
  axis = 'y',
  flipOnHover = true,
  flipOnClick = true,
  tilt = true,
  tiltMax = 12,
  glare = true,
  glareOpacity = 0.22,
  hoverScale = 1.03,
  perspective = 1100,
  width = '100%',
  height = 380,
  radius = 22,
  background = '#0B1C3D',
  color = '#FFFFFF',
  shadow = true,
  shadowColor = '#000000',
  shadowOpacity = 0.35,
  className = '',
  onFlipChange,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tiltState, setTiltState] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const updateFlip = (next: boolean) => {
    setIsFlipped((prev) => {
      if (prev !== next) onFlipChange?.(next);
      return next;
    });
  };

  const isTouchDevice = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(hover: none), (pointer: coarse)').matches;

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (flipOnHover && !isTouchDevice()) {
      updateFlip(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setTiltState({ rx: 0, ry: 0, gx: 50, gy: 50 });
    if (flipOnHover && !isTouchDevice()) {
      updateFlip(false);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!tilt || isTouchDevice() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 2 * tiltMax;
    const rx = -(py - 0.5) * 2 * tiltMax;
    setTiltState({ rx, ry, gx: px * 100, gy: py * 100 });
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // Allow clickable links or buttons inside front/back faces to navigate directly
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button')) return;
    if (flipOnClick) {
      updateFlip(!isFlipped);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('a, button')) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      updateFlip(!isFlipped);
    }
  };

  const boxShadow = shadow
    ? `0 22px 46px -18px color-mix(in srgb, ${shadowColor} ${Math.round(shadowOpacity * 100)}%, transparent)`
    : undefined;

  const tiltTransform = isHovered
    ? `scale(${hoverScale}) rotateX(${tiltState.rx.toFixed(2)}deg) rotateY(${tiltState.ry.toFixed(2)}deg)`
    : 'scale(1) rotateX(0deg) rotateY(0deg)';

  return (
    <div
      ref={cardRef}
      role="group"
      tabIndex={0}
      className={`rb-flip-card ${className}`.trim()}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        perspective: `${perspective}px`,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      <div
        className="rb-flip-card-tilt"
        style={{
          transform: tiltTransform,
          borderRadius: `${radius}px`,
          boxShadow,
        }}
      >
        <div
          className={`rb-flip-card-inner${
            isFlipped ? (axis === 'x' ? ' is-flipped-x' : ' is-flipped-y') : ''
          }`}
          style={{ borderRadius: `${radius}px` }}
        >
          {/* Front Face */}
          <div
            className="rb-flip-card-face rb-flip-card-front"
            style={{
              borderRadius: `${radius}px`,
              background,
              color,
            }}
          >
            {front}
            {glare && (
              <div
                className="rb-flip-card-glare"
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at ${tiltState.gx}% ${tiltState.gy}%, rgba(255,255,255,${glareOpacity}), transparent 62%)`,
                }}
              />
            )}
          </div>

          {/* Back Face */}
          <div
            className={`rb-flip-card-face ${
              axis === 'x' ? 'rb-flip-card-back--x' : 'rb-flip-card-back--y'
            }`}
            style={{
              borderRadius: `${radius}px`,
              background,
              color,
            }}
          >
            {back}
            {glare && (
              <div
                className="rb-flip-card-glare"
                aria-hidden="true"
                style={{
                  background: `radial-gradient(circle at ${100 - tiltState.gx}% ${tiltState.gy}%, rgba(255,255,255,${
                    glareOpacity * 0.75
                  }), transparent 65%)`,
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlipCard;
