export type StatusBadgeVariant =
  | 'active-initiative'
  | 'upcoming-planned'
  | 'featured'
  | 'upcoming'
  | 'external'
  | 'dark'
  | 'violet'
  | 'steel-blue';

interface StatusBadgeProps {
  label: string;
  variant?: StatusBadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<StatusBadgeVariant, string> = {
  'active-initiative': 'bg-primary-ink text-pure-white rounded-sm',
  'upcoming-planned': 'bg-forge-orange text-on-forge-orange rounded-sm',
  featured: 'bg-forge-orange text-on-forge-orange rounded-none',
  upcoming: 'border border-hairline-border bg-warm-paper text-primary-ink rounded-none',
  external: 'border border-dark-border text-muted-on-dark rounded-none',
  dark: 'border border-dark-border bg-primary-ink text-pure-white rounded-none',
  violet: 'bg-violet text-on-violet rounded-sm',
  'steel-blue': 'bg-steel-blue text-on-steel-blue rounded-sm',
};

export function StatusBadge({ label, variant = 'active-initiative', className = '' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-block px-2.5 py-1 font-label text-label-sm uppercase ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {label}
    </span>
  );
}
