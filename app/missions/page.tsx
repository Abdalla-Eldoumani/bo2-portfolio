import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ScreenShell } from '@/components/chrome/screen-shell';
import { MissionSelect } from '@/components/missions/mission-select';
import { projects } from '@/lib/data/projects';

export const metadata: Metadata = {
  title: 'Mission Select',
  description:
    'Twenty projects, with source and live links where they have them. Each one comes with a small game.',
};

export default function MissionsPage() {
  return (
    <ScreenShell
      title="Mission Select"
      headerRight={
        <span className="font-mono text-[11px] tracking-[0.14em] text-teal">
          {projects.length} OPS ON ROTATION
        </span>
      }
    >
      {/* Suspense: MissionSelect reads ?op= via useSearchParams. */}
      <Suspense fallback={null}>
        <MissionSelect />
      </Suspense>
    </ScreenShell>
  );
}
