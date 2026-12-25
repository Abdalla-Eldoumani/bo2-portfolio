import { Scene } from '@/components/chrome/scene';

/* Every screen but the lobby: the scene, a title, and the content under it. */

export function ScreenShell({
  title,
  headerRight,
  children,
  lost = false,
}: {
  title: string;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  lost?: boolean;
}) {
  return (
    <>
      <Scene variant={lost ? 'lost' : 'interior'} />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto flex min-h-dvh w-full max-w-[1368px] flex-col px-4 pb-24 pt-16 sm:px-6 lg:px-9 lg:pt-[72px]"
      >
        <header className="rise mb-5 lg:mb-7" style={{ '--i': 0 } as React.CSSProperties}>
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h1 className="font-display text-[34px] font-bold uppercase leading-none tracking-[-0.01em] text-ink lg:text-[56px]">
              {title}
            </h1>
            {headerRight}
          </div>
          <div className="mt-3 h-px w-full bg-white/10" />
        </header>
        {children}
      </main>
    </>
  );
}
