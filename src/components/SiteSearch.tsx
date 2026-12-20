import * as React from 'react';
import { navigate } from 'astro:transitions/client';
import { SearchIcon } from 'lucide-react';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';

export interface SearchItem {
  label: string;
  href: string;
  /** Extra words that should match, e.g. the other language's name. */
  keywords?: string[];
  meta?: string;
}

interface Props {
  groups: Array<{ heading: string; items: SearchItem[] }>;
  strings: { button: string; placeholder: string; empty: string; title: string; description: string };
}

/** Lowercase and strip accents so "infanteria" matches "Infantería". */
const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** Every typed word must appear somewhere in the item's text. No fuzzy letter matching. */
function filter(value: string, search: string, keywords?: string[]) {
  const hay = fold([value, ...(keywords ?? [])].join(' '));
  const words = fold(search).split(/\s+/).filter(Boolean);
  if (words.length === 0) return 1;
  if (!words.every((w) => hay.includes(w))) return 0;
  // Name matches rank above keyword-only matches.
  return words.every((w) => fold(value).includes(w)) ? 1 : 0.5;
}

/** Header search: a shadcn command palette over the guide's pages. Opens with the button or Ctrl/⌘ K. */
export default function SiteSearch({ groups, strings }: Props) {
  const [open, setOpen] = React.useState(false);
  const [isMac, setIsMac] = React.useState(false);

  React.useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    // Same-page #fragment moves fire no hashchange; pages that react to the hash listen for it.
    navigate(href).then(() => window.dispatchEvent(new HashChangeEvent('hashchange')));
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={strings.button}
        className="inline-flex h-9 min-w-9 items-center gap-2 rounded-md border border-input bg-panel-1 px-2.5 text-sm text-muted-foreground transition-colors hover:border-brass hover:text-foreground sm:w-56"
      >
        <SearchIcon className="size-4 shrink-0" aria-hidden="true" />
        <span className="hidden flex-1 text-left sm:inline">{strings.button}</span>
        <kbd className="hidden rounded-sm border border-border px-1.5 font-mono text-[0.65rem] sm:inline">
          {isMac ? '⌘' : 'Ctrl'} K
        </kbd>
      </button>
      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={strings.title}
        description={strings.description}
        className="border-border bg-panel-1"
        commandProps={{ filter }}
      >
        <CommandInput placeholder={strings.placeholder} />
        <CommandList>
          <CommandEmpty>{strings.empty}</CommandEmpty>
          {groups.map((g) => (
            <CommandGroup key={g.heading} heading={g.heading}>
              {g.items.map((item) => (
                <CommandItem
                  key={item.href}
                  value={`${item.label} ${item.href}`}
                  keywords={item.keywords}
                  onSelect={() => go(item.href)}
                  className="data-[selected=true]:bg-panel-2 data-[selected=true]:text-brass-glow"
                >
                  <span className="flex-1">{item.label}</span>
                  {item.meta && <span className="font-mono text-xs tabular-nums text-muted-foreground">{item.meta}</span>}
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
}
