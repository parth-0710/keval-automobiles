import type { ReactNode } from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  action?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  action,
}: SectionHeadingProps) {
  const isCenter = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter ? 'items-center text-center max-w-2xl mx-auto' : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCenter ? '' : 'max-w-2xl'}>
        {eyebrow && (
          <div
            className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] mb-3 ${
              isDark ? 'text-accent-400' : 'text-accent-600 dark:text-accent-400'
            }`}
          >
            <span className={`inline-block w-5 h-0.5 ${isDark ? 'bg-accent-400' : 'bg-accent-500 dark:bg-accent-400'}`} />
            {eyebrow}
          </div>
        )}
        <h2
          className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight ${
            isDark ? 'text-white' : 'text-navy-900 dark:text-white'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`mt-3 text-base leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && !isCenter && <div className="shrink-0">{action}</div>}
    </div>
  );
}
