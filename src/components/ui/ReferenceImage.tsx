interface ReferenceImageProps {
  src: string;
  alt: string;
  slotLabel?: string;
  aspectClassName?: string;
  className?: string;
}

export function ReferenceImage({
  src,
  alt,
  slotLabel = '[REAL STUDENT FORGE PHOTO]',
  aspectClassName = 'aspect-[16/10]',
  className = '',
}: ReferenceImageProps) {
  return (
    <div className={`relative border border-hairline-border overflow-hidden bg-warm-paper ${aspectClassName} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      {slotLabel ? (
        <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-primary-ink text-pure-white font-label text-label-sm">
          {slotLabel}
        </span>
      ) : null}
    </div>
  );
}
