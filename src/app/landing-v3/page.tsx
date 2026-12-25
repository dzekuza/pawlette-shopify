import type { Metadata } from 'next';
import { LandingPageV3 } from '@/components/LandingPageV3';

export const metadata: Metadata = {
  title: 'PawsCharm — Artefakt × Baseline Light Landing',
  robots: { index: false, follow: false },
};

export default function LandingV3Page() {
  return <LandingPageV3 />;
}
