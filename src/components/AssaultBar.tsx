import * as React from 'react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import { cn } from '@/lib/utils';

export interface DrillView {
  id: string;
  anchor: string;
  icon: string;
  route: string;
  name: string;
  what: string;
  needs: string;
  fallback: string;
}

interface Props {
  drills: DrillView[];
  /** Drill shown before anyone picks one. */
  initial: string;
  strings: { bar: string; label: string; needs: string; fallback: string; diagram: string; legend: string; of: string };
}

function DrillIcon({ drill, className }: { drill: DrillView; className?: string }) {
  if (!drill.icon) return <span className="font-mono text-xs font-semibold">AUTO</span>;
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={drill.icon} />
    </svg>
  );
}

function RouteDiagram({ drill, label }: { drill: DrillView; label: string }) {
  return (
    <svg viewBox="0 0 240 200" role="img" aria-label={label} className="h-auto w-full max-w-64">
      <path
        d="M0 40H240M0 80H240M0 120H240M0 160H240M40 0V200M80 0V200M120 0V200M160 0V200M200 0V200"
        stroke="var(--dfl-panel-2)"
        strokeWidth={1}
      />
      <rect x={96} y={22} width={48} height={22} rx={3} fill="var(--dfl-panel-2)" stroke="var(--dfl-red)" strokeWidth={1.5} />
      <g fill="var(--dfl-red)">
        <circle cx={110} cy={33} r={4} />
        <circle cx={130} cy={33} r={4} />
      </g>
      <path d={drill.route} fill="none" stroke="var(--dfl-brass)" strokeWidth={2.2} strokeDasharray="6 5" strokeLinecap="round" />
      <g fill="var(--dfl-blue)">
        <circle cx={100} cy={176} r={5} />
        <circle cx={120} cy={176} r={5} />
        <circle cx={140} cy={176} r={5} />
      </g>
    </svg>
  );
}

/**
 * The in-game ASSAULT row: one button per drill, and a panel for the picked one.
 * Every panel is in the HTML; the others are hidden. A #drill-<id> link opens that drill.
 */
export default function AssaultBar({ drills, initial, strings }: Props) {
  const [value, setValue] = React.useState(initial);
  const rootRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const fromHash = () => {
      const hit = drills.find((d) => `#${d.anchor}` === window.location.hash);
      if (!hit) return;
      setValue(hit.id);
      rootRef.current?.scrollIntoView({ block: 'start' });
    };
    // The client router moves between #fragments on the same page with pushState,
    // which fires no hashchange, so in-page drill links are caught on click too.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#drill-"]');
      if (a) requestAnimationFrame(fromHash);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    window.addEventListener('popstate', fromHash);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', fromHash);
      window.removeEventListener('popstate', fromHash);
      document.removeEventListener('click', onClick);
    };
  }, [drills]);

  // Keep the page's drill list (left column) pointing at the open drill.
  React.useEffect(() => {
    const anchor = drills.find((d) => d.id === value)?.anchor;
    document.querySelectorAll<HTMLAnchorElement>('a[href^="#drill-"]').forEach((a) => {
      if (a.closest('[role="tablist"]')) return;
      if (a.getAttribute('href') === `#${anchor}` && a.closest('nav')) a.setAttribute('aria-current', 'true');
      else if (a.closest('nav')) a.removeAttribute('aria-current');
    });
  }, [value, drills]);

  const total = String(drills.length).padStart(2, '0');

  return (
    <TabsPrimitive.Root ref={rootRef} value={value} onValueChange={setValue} className="flex scroll-mt-24 flex-col gap-4">
      <div className="panel flex flex-col gap-2 px-3 py-3">
        <span className="label" aria-hidden="true">
          {strings.bar}
        </span>
        <TabsPrimitive.List aria-label={strings.label} className="flex flex-wrap gap-1.5">
          {drills.map((d) => (
            <TabsPrimitive.Trigger
              key={d.id}
              value={d.id}
              id={`${d.anchor}-tab`}
              aria-label={d.name}
              title={d.name}
              className={cn(
                'flex h-11 w-12 cursor-pointer items-center justify-center rounded-md border border-border bg-panel-2/60 text-muted-foreground transition-colors',
                'hover:border-brass hover:text-foreground',
                'data-[state=active]:border-brass data-[state=active]:bg-brass/20 data-[state=active]:text-brass-glow',
              )}
            >
              <DrillIcon drill={d} className="size-6" />
            </TabsPrimitive.Trigger>
          ))}
        </TabsPrimitive.List>
      </div>

      {drills.map((d, i) => (
        <TabsPrimitive.Content key={d.id} value={d.id} forceMount className="outline-none data-[state=inactive]:hidden">
          <article className="panel flex flex-col gap-4 border-border-strong p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-16 flex-none items-center justify-center rounded-md border border-brass bg-panel-2 text-brass-glow">
                <DrillIcon drill={d} className="size-8" />
              </span>
              <div className="flex flex-col gap-1">
                <span className="label">
                  {String(i + 1).padStart(2, '0')} {strings.of} {total}
                </span>
                <h3 className="text-3xl font-bold text-foreground sm:text-4xl">{d.name}</h3>
              </div>
            </div>
            <p className="text-base leading-relaxed sm:text-lg">{d.what}</p>
            <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] gap-px overflow-hidden rounded-md border border-border bg-border">
              <div className="flex flex-col gap-1.5 bg-card px-4 py-3.5">
                <dt className="label">{strings.needs}</dt>
                <dd className="text-[0.95rem] text-foreground">{d.needs}</dd>
              </div>
              <div className="flex flex-col gap-1.5 bg-card px-4 py-3.5">
                <dt className="label">{strings.fallback}</dt>
                <dd className="text-[0.95rem] text-foreground">{d.fallback}</dd>
              </div>
            </dl>
            <figure className="m-0 flex flex-wrap items-end gap-x-6 gap-y-2 rounded-md border border-border bg-panel-0/40 p-4">
              <div className="flex w-full max-w-60 flex-col gap-2">
                <span className="label">{strings.diagram}</span>
                <RouteDiagram drill={d} label={`${d.name}: ${d.what}`} />
              </div>
              <figcaption className="text-sm text-muted-foreground">{strings.legend}</figcaption>
            </figure>
          </article>
        </TabsPrimitive.Content>
      ))}
    </TabsPrimitive.Root>
  );
}
