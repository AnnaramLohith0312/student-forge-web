import type { ReactNode } from 'react';

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
}

export function SectionContainer({ children, className = '' }: SectionContainerProps) {
  return (
    <div className={`max-w-[1920px] w-full mx-auto px-5 md:px-10 xl:px-page-margin ${className}`}>
      {children}
    </div>
  );
}
