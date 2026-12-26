'use client';

import { useState } from 'react';
import { cn } from '@/lib/utils';
import {
  LOGO_CHARM,
  LOGO_PAW,
  LOGO_PAW_PADS,
  LOGO_PAWS,
  LOGO_STAR,
  LOGO_VIEW_BOX,
} from '@/components/shared/logo-paths';

type LogoPhase = 'intro' | 'idle' | 'hop';

interface AnimatedLogoProps {
  className?: string;
}

const STEP_MS = { intro: 60, hop: 35, idle: 0 } as const;
const PART_CLASS = 'origin-bottom [transform-box:fill-box] motion-reduce:animate-none';

/** The PawsCharm logo with letters that jump in, and hop in a wave on hover. Plays when mounted: change its `key` to replay. Decorative: name the link around it. */
export function AnimatedLogo({ className }: AnimatedLogoProps) {
  const [phase, setPhase] = useState<LogoPhase>('intro');

  const delay = (step: number) =>
    phase === 'idle' ? undefined : { animationDelay: `${Math.round(step * STEP_MS[phase])}ms` };
  const letterClass = cn(PART_CLASS, phase === 'intro' && 'animate-logo-in', phase === 'hop' && 'animate-logo-hop');
  const popClass = cn(PART_CLASS, 'origin-center', phase === 'intro' && 'animate-logo-pop');

  return (
    <span className="block" onPointerEnter={() => setPhase((current) => (current === 'idle' ? 'hop' : current))}>
      <svg viewBox={LOGO_VIEW_BOX} aria-hidden="true" focusable="false" className={cn('block overflow-visible', className)}>
        <g className={letterClass} style={delay(0)}>
          <path d={LOGO_PAW} className="fill-logo-pink" />
          {LOGO_PAW_PADS.map((d, i) => (
            <path key={d} d={d} className={cn('fill-logo-rose', popClass)} style={delay(6 + i * 1.2)} />
          ))}
        </g>
        {LOGO_PAWS.map((d, i) => (
          <path key={d} d={d} className={cn('fill-logo-green', letterClass)} style={delay(1 + i)} />
        ))}
        {LOGO_CHARM.map((d, i) => (
          <path key={d} d={d} className={cn('fill-logo-yellow', letterClass)} style={delay(3 + i)} />
        ))}
        {/* The star always moves last, so its end is the end of the whole animation */}
        <path
          d={LOGO_STAR}
          className={cn(
            'fill-logo-pink',
            PART_CLASS,
            'origin-center',
            phase === 'intro' && 'animate-logo-star',
            phase === 'hop' && 'animate-logo-spin',
          )}
          style={delay(10)}
          onAnimationEnd={() => setPhase('idle')}
        />
      </svg>
    </span>
  );
}
