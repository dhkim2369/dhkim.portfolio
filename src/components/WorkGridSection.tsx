import { useMemo, useState } from 'react';
import { Award, FileText, MessageSquarePlus, RotateCcw } from 'lucide-react';
import type { PortfolioProject, VideoFormat } from '../data/projects';
import { YouTubeEmbedPlayer } from './YouTubeEmbedPlayer';

interface WorkGridSectionProps {
  projects: PortfolioProject[];
  onOpenNotes: (project: PortfolioProject) => void;
  onWriteFeedback: (projectId: string) => void;
}

type FormatFilter = 'all' | VideoFormat;

function ProjectFolderCard({
  project,
  onOpenNotes,
  onWriteFeedback,
}: {
  project: PortfolioProject;
  onOpenNotes: (project: PortfolioProject) => void;
  onWriteFeedback: (projectId: string) => void;
}) {
  const isShort = project.format === 'short';

  return (
    <article className="flex flex-col">
      {/* 아카이브 폴더 상단 탭 */}
      <div className="flex items-end justify-between gap-2">
        <div className="inline-flex items-center gap-2 rounded-t-md border border-b-0 border-ink/20 bg-surface px-3 py-1.5 text-xs">
          <span className="font-mono font-semibold text-deepgreen tabular-nums">
            FILE {project.orderLabel}
          </span>
          <span aria-hidden="true" className="text-ink-subtle">
            /
          </span>
          <span className="font-medium text-ink whitespace-nowrap">{project.category}</span>
        </div>
        <span className="pb-1 font-mono text-[11px] text-ink-subtle tabular-nums whitespace-nowrap">
          {project.period}
        </span>
      </div>

      {/* 폴더 본문 */}
      <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-b-xl rounded-tr-xl border border-ink/20 bg-surface transition-colors hover:border-ink/40">
        <div>
          <YouTubeEmbedPlayer
            youtubeUrl={project.youtubeUrl}
            title={project.title}
            format={project.format}
            customThumbnail={project.customThumbnail}
          />

          <div className={isShort ? 'p-5' : 'p-6'}>
            {project.award && (
              <div className="mb-2.5 inline-flex items-center gap-1.5 bg-deepgreen px-2.5 py-1 text-[11px] font-semibold text-white">
                <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{project.award}</span>
              </div>
            )}

            <h3
              className={`font-bold tracking-tight text-ink ${
                isShort ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
              }`}
            >
              {project.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {project.summary}
            </p>

            {/* 역할 및 사용 툴 */}
            <dl className="mt-4 space-y-2 border-t border-hairline pt-4 text-xs">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="shrink-0 bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink">
                  역할
                </dt>
                <dd className="text-right font-medium text-ink">{project.role}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <dt className="shrink-0 bg-surface-muted px-2 py-0.5 font-mono text-[11px] text-ink">
                  사용 툴
                </dt>
                <dd className="text-right font-mono text-ink-muted">
                  {project.tools.join(' · ')}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div
          className={`flex items-center justify-between gap-2 border-t border-hairline bg-canvas/70 py-3 ${
            isShort ? 'px-5' : 'px-6'
          }`}
        >
          <button
            type="button"
            onClick={() => onOpenNotes(project)}
            className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-deepgreen whitespace-nowrap shrink-0 transition-colors hover:text-deepgreen-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepgreen"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>기획 의도·작업 노트</span>
          </button>

          <button
            type="button"
            onClick={() => onWriteFeedback(project.id)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-sm px-2 py-1.5 text-xs font-medium text-ink-muted whitespace-nowrap shrink-0 transition-colors hover:bg-surface-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepgreen"
          >
            <MessageSquarePlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>첨삭 메모</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function WorkGridSection({
  projects,
  onOpenNotes,
  onWriteFeedback,
}: WorkGridSectionProps) {
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [toolFilter, setToolFilter] = useState<string>('all');

  const availableTools = useMemo(() => {
    const toolSet = new Set<string>();
    projects.forEach((p) => {
      p.tools.forEach((tool) => toolSet.add(tool));
    });
    return ['all', ...Array.from(toolSet)];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesFormat = formatFilter === 'all' || project.format === formatFilter;
      const matchesTool = toolFilter === 'all' || project.tools.includes(toolFilter);
      return matchesFormat && matchesTool;
    });
  }, [projects, formatFilter, toolFilter]);

  const longProjects = useMemo(
    () => filteredProjects.filter((p) => p.format === 'long'),
    [filteredProjects],
  );
  const shortProjects = useMemo(
    () => filteredProjects.filter((p) => p.format === 'short'),
    [filteredProjects],
  );

  const totalLongCount = useMemo(
    () => projects.filter((p) => p.format === 'long').length,
    [projects],
  );
  const totalShortCount = useMemo(
    () => projects.filter((p) => p.format === 'short').length,
    [projects],
  );

  const filterTabs: { id: FormatFilter; label: string }[] = [
    { id: 'all', label: `전체 (${projects.length})` },
    { id: 'long', label: `롱폼 16:9 (${totalLongCount})` },
    { id: 'short', label: `숏폼 9:16 (${totalShortCount})` },
  ];

  const showLong = longProjects.length > 0 && (formatFilter === 'all' || formatFilter === 'long');
  const showShort = shortProjects.length > 0 && (formatFilter === 'all' || formatFilter === 'short');

  const handleResetFilters = () => {
    setFormatFilter('all');
    setToolFilter('all');
  };

  return (
    <section id="works" className="bg-canvas px-4 py-10 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-5 border-b border-hairline pb-6">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs tracking-wider text-deepgreen">
                ( SELECTED ARCHIVE )
              </p>
              <div className="mt-1.5 flex flex-wrap items-baseline gap-2.5">
                <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  <span className="italic font-semibold">W</span>ork Files
                </h2>
                <span className="text-base font-bold text-ink sm:text-lg">
                  〈 작업물 아카이브 〉
                </span>
              </div>
            </div>

            {/* 포맷별 필터 탭 */}
            <div
              role="tablist"
              aria-label="영상 포맷 필터"
              className="flex flex-wrap items-center gap-1 rounded-md border border-ink/15 bg-surface p-1"
            >
              {filterTabs.map((tab) => {
                const isActive = formatFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setFormatFilter(tab.id)}
                    className={`min-h-[34px] rounded-sm px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap shrink-0 tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-deepgreen ${
                      isActive
                        ? 'bg-deepgreen text-white'
                        : 'text-ink-muted hover:bg-surface-muted hover:text-ink'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 사용 툴별 보조 필터 바 */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="사용 툴 필터">
              <span className="mr-1 font-mono text-[11px] text-ink-subtle">TOOL FILTER</span>
              {availableTools.map((tool) => {
                const isSelected = toolFilter === tool;
                const count =
                  tool === 'all'
                    ? projects.length
                    : projects.filter((p) => p.tools.includes(tool)).length;

                return (
                  <button
                    key={tool}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setToolFilter(tool)}
                    className={`min-h-[30px] rounded-sm border px-2.5 py-1 font-mono text-[11px] font-medium whitespace-nowrap shrink-0 tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-deepgreen ${
                      isSelected
                        ? 'border-ink bg-ink text-white'
                        : 'border-ink/15 bg-surface text-ink-muted hover:border-ink/40 hover:text-ink'
                    }`}
                  >
                    {tool === 'all' ? '전체 툴' : tool} ({count})
                  </button>
                );
              })}
            </div>

            {(formatFilter !== 'all' || toolFilter !== 'all') && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex min-h-[30px] items-center gap-1 text-xs font-medium text-deepgreen hover:underline"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>필터 초기화 ({filteredProjects.length}개 표시 중)</span>
              </button>
            )}
          </div>
        </div>

        {/* 필터 결과가 없는 경우 */}
        {filteredProjects.length === 0 && (
          <div className="mt-10 flex flex-col items-center justify-center rounded-xl border border-ink/15 bg-surface px-6 py-16 text-center">
            <p className="text-sm font-semibold text-ink">
              선택한 포맷과 툴 조건에 해당하는 작업물이 없습니다.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-deepgreen px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-deepgreen-hover"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>전체 작업물 보기</span>
            </button>
          </div>
        )}

        {/* 16:9 롱폼 섹션 (2열 그리드) */}
        {showLong && (
          <div className="mt-10">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="bg-ink px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                  16:9 LONG-FORM
                </span>
                <h3 className="text-sm font-bold text-ink sm:text-base">
                  가로형 롱폼 · 단편 · 모션 아카이브
                </h3>
              </div>
              <span className="font-mono text-xs text-ink-subtle tabular-nums">
                {longProjects.length} Works
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
              {longProjects.map((project) => (
                <ProjectFolderCard
                  key={project.id}
                  project={project}
                  onOpenNotes={onOpenNotes}
                  onWriteFeedback={onWriteFeedback}
                />
              ))}
            </div>
          </div>
        )}

        {/* 9:16 숏폼 섹션 (3열 그리드 + 컴팩트 세로 프레임) */}
        {showShort && (
          <div className={showLong ? 'mt-16 border-t border-hairline pt-12' : 'mt-10'}>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="bg-deepgreen px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white">
                  9:16 SHORT-FORM
                </span>
                <h3 className="text-sm font-bold text-ink sm:text-base">
                  세로형 숏폼 · 캠페인 · 티저 릴스
                </h3>
              </div>
              <span className="font-mono text-xs text-ink-subtle tabular-nums">
                {shortProjects.length} Reels
              </span>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
              {shortProjects.map((project) => (
                <ProjectFolderCard
                  key={project.id}
                  project={project}
                  onOpenNotes={onOpenNotes}
                  onWriteFeedback={onWriteFeedback}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
