import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';

interface Props {
  current: string;
  label: string;
  options: Array<{ locale: string; label: string; href: string }>;
}

/** ES/EN switch. Each item is a real link, so it works before hydration too. */
export default function LangSwitch({ current, label, options }: Props) {
  return (
    <ToggleGroup
      type="single"
      value={current}
      variant="outline"
      size="sm"
      aria-label={label}
      className="font-mono text-xs"
    >
      {options.map((o) => (
        <ToggleGroupItem key={o.locale} value={o.locale} asChild>
          <a
            href={o.href}
            hrefLang={o.locale}
            lang={o.locale}
            aria-current={o.locale === current ? 'true' : undefined}
            className="no-underline px-2.5 tracking-widest data-[state=on]:text-brass-glow data-[state=on]:bg-panel-2"
            onClick={() => {
              try {
                localStorage.setItem('dfl-lang', o.locale);
              } catch {}
            }}
          >
            {o.label}
          </a>
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
}
