import { useEffect, useState } from 'react';
import { PORTFOLIO_PROFILE } from '../data/projects';

type SectionId = 'works' | 'about' | 'feedback' | null;

const NAV_ITEMS: { id: Exclude<SectionId, null>; label: string }[] = [
  { id: 'works', label: '작업물' },
  { id: 'about', label: '소개' },
  { id: 'feedback', label: '첨삭 메모' },
];

export function Navbar() {
  const [activeSection, setActiveSection] = useState<SectionId>(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrollMarker = window.scrollY + 140;
      const worksEl = document.getElementById('works');
      const aboutEl = document.getElementById('about');
      const feedbackEl = document.getElementById('feedback');

      if (feedbackEl && scrollMarker >= feedbackEl.offsetTop) {
        setActiveSection('feedback');
      } else if (aboutEl && scrollMarker >= aboutEl.offsetTop) {
        setActiveSection('about');
      } else if (worksEl && scrollMarker >= worksEl.offsetTop) {
        setActiveSection('works');
      } else {
        setActiveSection(null);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a
          href="#top"
          className="flex items-center gap-2 text-sm font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 transition-colors hover:text-deepgreen sm:text-base"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center bg-deepgreen font-[family-name:var(--font-display)] text-xs font-bold italic text-white">
            D
          </span>
          <span>{PORTFOLIO_PROFILE.portfolioTitle}</span>
        </a>

        <nav aria-label="주요 섹션 이동" className="flex items-center gap-5 sm:gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`text-xs font-medium whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deepgreen sm:text-sm ${
                  isActive
                    ? 'border-deepgreen font-semibold text-deepgreen'
                    : 'border-transparent text-ink-muted hover:border-deepgreen/50 hover:text-deepgreen'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
