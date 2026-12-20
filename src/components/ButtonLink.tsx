import type { VariantProps } from 'class-variance-authority';
import { Button, type buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * shadcn Button rendered as a link. Astro wraps children passed to React in
 * its own element, which breaks `asChild`, so the <a> is built here instead.
 */
interface Props extends VariantProps<typeof buttonVariants> {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function ButtonLink({ href, children, className, variant, size }: Props) {
  return (
    <Button asChild variant={variant} size={size ?? 'lg'} className={cn('font-display text-base uppercase tracking-wide no-underline', className)}>
      <a href={href}>{children}</a>
    </Button>
  );
}
