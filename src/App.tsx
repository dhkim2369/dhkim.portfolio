import { useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { FeedbackMemoSection } from './components/FeedbackMemoSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectNoteModal } from './components/ProjectNoteModal';
import { WorkGridSection } from './components/WorkGridSection';
import { PORTFOLIO_PROFILE, PROJECTS, type PortfolioProject } from './data/projects';

export default function App() {
  const [activeNoteProject, setActiveNoteProject] = useState<PortfolioProject | null>(null);
  const [feedbackTargetId, setFeedbackTargetId] = useState<string>('overall');
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  const featuredProject = useMemo(() => {
    return PROJECTS.find((project) => project.featured) ?? PROJECTS[0];
  }, []);

  const { previousProject, nextProject } = useMemo(() => {
    if (!activeNoteProject) {
      return { previousProject: null, nextProject: null };
    }
    const index = PROJECTS.findIndex((p) => p.id === activeNoteProject.id);
    return {
      previousProject: index > 0 ? PROJECTS[index - 1] : null,
      nextProject: index >= 0 && index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
    };
  }, [activeNoteProject]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWriteFeedback = (projectId: string) => {
    setFeedbackTargetId(projectId);
    const feedbackEl = document.getElementById('feedback');
    if (feedbackEl) {
      feedbackEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Navbar />

      <main>
        {featuredProject && (
          <HeroSection
            featuredProject={featuredProject}
            onOpenNotes={setActiveNoteProject}
          />
        )}

        <WorkGridSection
          projects={PROJECTS}
          onOpenNotes={setActiveNoteProject}
          onWriteFeedback={handleWriteFeedback}
        />

        <AboutSection />

        <FeedbackMemoSection
          projects={PROJECTS}
          selectedTargetId={feedbackTargetId}
          onChangeTargetId={setFeedbackTargetId}
        />
      </main>

      <footer className="border-t border-hairline bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-8 text-xs text-ink-subtle sm:flex-row sm:items-center sm:px-8">
          <p>
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name} ({PORTFOLIO_PROFILE.englishName}).
          </p>
          <p className="font-mono">{PORTFOLIO_PROFILE.email}</p>
        </div>
      </footer>

      {/* 우측 하단 맨 위로(Top) 이동 버튼 */}
      {showScrollTop && (
        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label="페이지 맨 위로 이동"
          className="fixed right-5 bottom-5 z-30 inline-flex h-10 items-center gap-1.5 rounded-md border border-ink/20 bg-surface px-3 font-mono text-xs font-medium text-ink shadow-md transition-colors hover:border-deepgreen hover:bg-deepgreen hover:text-white focus-visible:outline-2 focus-visible:outline-deepgreen sm:right-8 sm:bottom-8"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          <span>TOP</span>
        </button>
      )}

      <ProjectNoteModal
        project={activeNoteProject}
        previousProject={previousProject}
        nextProject={nextProject}
        onSelectProject={setActiveNoteProject}
        onClose={() => setActiveNoteProject(null)}
        onWriteFeedback={handleWriteFeedback}
      />
    </div>
  );
}
