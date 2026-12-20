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

export interface AutoCheckView {
  anchor: string;
  when: string;
  result: string;
}

interface Props {
  drills: DrillView[];
  /** Drill shown before anyone picks one. */
  initial: string;
  /** AUTO's checks, shown only while AUTO is picked. */
  checks: AutoCheckView[];
  rules: Array<{ title: string; body: string }>;
  strings: {
    bar: string;
    label: string;
    needs: string;
    fallback: string;
    diagram: string;
    legend: string;
    of: string;
    autoTitle: string;
    autoHint: string;
    autoNote: string;
    rulesTitle: string;
  };
}

const AUTO = 'auto';

/** Same look as SectionHeading.astro's numbered style. */
function Heading({ id, index, children }: { id: string; index: number; children: React.ReactNode }) {
  return (
    <div className="mb-5 flex items-baseline gap-3 border-b border-border pb-2">
      <span className="font-mono text-sm text-brass" aria-hidden="true">
        {String(index).padStart(2, '0')}
      </span>
      <h2 id={id} className="scroll-mt-24 text-2xl sm:text-3xl">
        {children}
      </h2>
    </div>
  );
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
export default function AssaultBar({ drills, initial, checks, rules, strings }: Props) {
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
    // "On this page": section 01 is named after the open drill, and AUTO's section only exists for AUTO.
    const drillLink = document.querySelector<HTMLAnchorElement>('nav a[href="#drill"]');
    const name = drills.find((d) => d.id === value)?.name;
    if (drillLink && name) drillLink.textContent = name;
    // Breadcrumb ends with the open drill, like a squad page ends with the squad.
    const crumb = document.getElementById('crumb-drill');
    if (crumb && name) crumb.textContent = name;
    const autoItem = document.querySelector('nav a[href="#auto"]')?.closest('li');
    if (autoItem) autoItem.hidden = value !== AUTO;
  }, [value, drills]);

  const total = String(drills.length).padStart(2, '0');

  return (
    <TabsPrimitive.Root ref={rootRef} value={value} onValueChange={setValue} className="flex scroll-mt-24 flex-col gap-10">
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

      <div id="drill" className="scroll-mt-24">
        {drills.map((d, i) => (
          <TabsPrimitive.Content key={d.id} value={d.id} forceMount className="outline-none data-[state=inactive]:hidden">
            <section aria-labelledby={`${d.anchor}-title`}>
              <Heading id={`${d.anchor}-title`} index={1}>
                {d.name}
              </Heading>
              <article className="panel flex flex-col gap-4 border-border-strong p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-14 w-16 flex-none items-center justify-center rounded-md border border-brass bg-panel-2 text-brass-glow">
                    <DrillIcon drill={d} className="size-8" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <span className="label">
                      {String(i + 1).padStart(2, '0')} {strings.of} {total}
                    </span>
                    <p className="text-base leading-relaxed sm:text-lg">{d.what}</p>
                  </div>
                </div>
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
            </section>

            {d.id === AUTO && (
              <section aria-labelledby="auto" className="mt-12">
                <Heading id="auto" index={2}>
                  {strings.autoTitle}
                </Heading>
                <p className="mb-4 text-muted-foreground">{strings.autoHint}</p>
                <ol className="panel divide-y divide-border overflow-hidden">
                  {checks.map((c, n) => (
                    <li
                      key={n}
                      className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-1 px-4 py-3 odd:bg-panel-2/40 sm:grid-cols-[2.5rem_minmax(0,1fr)_1.25rem_minmax(0,0.8fr)]"
                    >
                      <span className="font-display text-2xl font-bold text-muted-foreground" aria-hidden="true">
                        {String(n + 1).padStart(2, '0')}
                      </span>
                      <span>{c.when}</span>
                      <svg className="hidden size-5 text-brass sm:block" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth={1.8} />
                      </svg>
                      <a
                        href={`#${c.anchor}`}
                        className="col-start-2 font-display text-lg font-semibold uppercase text-brass-glow no-underline hover:underline sm:col-start-auto"
                      >
                        <span className="sr-only">→ </span>
                        {c.result}
                      </a>
                    </li>
                  ))}
                </ol>
                <p className="mt-3 text-sm text-muted-foreground">{strings.autoNote}</p>
              </section>
            )}
          </TabsPrimitive.Content>
        ))}
      </div>

      <section aria-labelledby="rules">
        <Heading id="rules" index={value === AUTO ? 3 : 2}>
          {strings.rulesTitle}
        </Heading>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-3">
          {rules.map((r) => (
            <div key={r.title} className="panel flex flex-col gap-2 p-5">
              <h3 className="font-mono text-xs font-normal tracking-[0.14em] text-brass">{r.title}</h3>
              <p className="text-[0.95rem] leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
      </section>
    </TabsPrimitive.Root>
  );
}
