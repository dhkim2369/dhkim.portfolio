import { useEffect, useRef } from 'react';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MessageSquarePlus,
  X,
} from 'lucide-react';
import type { PortfolioProject } from '../data/projects';
import { parseYouTubeUrl } from '../utils/youtube';
import { YouTubeEmbedPlayer } from './YouTubeEmbedPlayer';

interface ProjectNoteModalProps {
  project: PortfolioProject | null;
  previousProject: PortfolioProject | null;
  nextProject: PortfolioProject | null;
  onSelectProject: (project: PortfolioProject) => void;
  onClose: () => void;
  onWriteFeedback: (projectId: string) => void;
}

export function ProjectNoteModal({
  project,
  previousProject,
  nextProject,
  onSelectProject,
  onClose,
  onWriteFeedback,
}: ProjectNoteModalProps) {
  const modalBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    if (modalBodyRef.current) {
      modalBodyRef.current.scrollTop = 0;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && previousProject) {
        onSelectProject(previousProject);
      } else if (event.key === 'ArrowRight' && nextProject) {
        onSelectProject(nextProject);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, previousProject, nextProject, onSelectProject, onClose]);

  if (!project) return null;

  const parsedUrl = parseYouTubeUrl(project.youtubeUrl);
  const isShort = project.format === 'short';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs sm:p-6"
      onClick={onClose}
    >
      <div
        ref={modalBodyRef}
        className={`relative max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-ink/20 bg-surface shadow-2xl ${
          isShort ? 'max-w-4xl' : 'max-w-3xl'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 모달 상단 헤더 */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-hairline bg-surface/95 px-6 py-4 backdrop-blur-xs">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-deepgreen px-2 py-0.5 font-mono text-[11px] font-medium text-white tabular-nums">
                FILE {project.orderLabel}
              </span>
              <span className="font-medium text-deepgreen">{project.category}</span>
              <span aria-hidden="true" className="text-ink-subtle">
                ·
              </span>
              <span className="font-mono text-ink-muted tabular-nums">{project.period}</span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1.5 truncate text-base font-bold text-ink sm:text-lg"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="작업 노트 창 닫기"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-ink/20 text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-deepgreen"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* 9:16 숏폼은 좌우 분할(영상 + 노트), 16:9 롱폼은 상하 배치 */}
        <div className={isShort ? 'grid grid-cols-1 md:grid-cols-12' : ''}>
          <div
            className={
              isShort
                ? 'flex items-center justify-center bg-ink md:col-span-5'
                : ''
            }
          >
            <YouTubeEmbedPlayer
              key={project.id}
              youtubeUrl={project.youtubeUrl}
              title={project.title}
              format={project.format}
              customThumbnail={project.customThumbnail}
              variant="modal"
              autoActivate
            />
          </div>

          <div
            className={`space-y-6 p-6 sm:p-8 ${
              isShort ? 'md:col-span-7' : ''
            }`}
          >
            {project.award && (
              <div className="inline-flex items-center gap-2 bg-deepgreen px-3 py-1.5 text-xs font-semibold text-white">
                <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{project.award}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 border-b border-hairline pb-5 text-xs sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] text-ink-subtle">ROLE</p>
                <p className="mt-1 font-medium text-ink">{project.role}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-ink-subtle">TOOLS</p>
                <p className="mt-1 font-mono text-ink">{project.tools.join(' · ')}</p>
              </div>
              <div>
                <p className="font-mono text-[11px] text-ink-subtle">REFERENCE</p>
                <p className="mt-1 truncate text-ink-muted" title={project.originalReference}>
                  {project.originalReference}
                </p>
              </div>
            </div>

            <div>
              <span className="inline-block bg-deepgreen px-2.5 py-0.5 text-xs font-semibold text-white">
                기획 의도
              </span>
              <p className="mt-3 text-sm leading-relaxed text-ink">
                {project.planningIntent}
              </p>
            </div>

            <div>
              <span className="inline-block bg-ink px-2.5 py-0.5 text-xs font-semibold text-white">
                작업 노트 및 연출 포인트
              </span>
              <ul className="mt-3 space-y-2.5">
                {project.productionNotes.map((note, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
                  >
                    <span className="mt-0.5 font-mono text-xs font-semibold text-deepgreen tabular-nums">
                      ({String(idx + 1).padStart(2, '0')})
                    </span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 유튜브 링크 & 첨삭 메모 버튼 */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
              {parsedUrl.watchUrl ? (
                <a
                  href={parsedUrl.watchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-ink"
                >
                  <span>YouTube 원본 페이지로 이동</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onWriteFeedback(project.id);
                }}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-deepgreen px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-deepgreen-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepgreen sm:text-sm"
              >
                <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                <span>이 작품에 첨삭 메모 남기기</span>
              </button>
            </div>
          </div>
        </div>

        {/* 이전 / 다음 작업 연속 탐색 바 */}
        <div className="grid grid-cols-2 border-t border-hairline bg-canvas/85">
          {previousProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(previousProject)}
              className="flex min-h-[52px] items-center gap-2 border-r border-hairline px-5 py-3 text-left transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-deepgreen"
            >
              <ChevronLeft className="h-4 w-4 shrink-0 text-deepgreen" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-mono text-[10px] text-ink-subtle">이전 작업</p>
                <p className="truncate text-xs font-semibold text-ink sm:text-sm">
                  {previousProject.title}
                </p>
              </div>
            </button>
          ) : (
            <div className="border-r border-hairline px-5 py-3 text-xs text-ink-subtle/60 flex items-center">
              첫 번째 작업물입니다
            </div>
          )}

          {nextProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="flex min-h-[52px] items-center justify-end gap-2 px-5 py-3 text-right transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-deepgreen"
            >
              <div className="min-w-0">
                <p className="font-mono text-[10px] text-ink-subtle">다음 작업</p>
                <p className="truncate text-xs font-semibold text-ink sm:text-sm">
                  {nextProject.title}
                </p>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-deepgreen" aria-hidden="true" />
            </button>
          ) : (
            <div className="px-5 py-3 text-xs text-ink-subtle/60 flex items-center justify-end">
              마지막 작업물입니다
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
