import { ArrowDownRight, FileText } from 'lucide-react';
import { PORTFOLIO_PROFILE, type PortfolioProject } from '../data/projects';
import { YouTubeEmbedPlayer } from './YouTubeEmbedPlayer';

interface HeroSectionProps {
  featuredProject: PortfolioProject;
  onOpenNotes: (project: PortfolioProject) => void;
}

export function HeroSection({ featuredProject, onOpenNotes }: HeroSectionProps) {
  return (
    <section id="top" className="bg-canvas px-4 pt-6 pb-8 sm:px-8 sm:pt-10 sm:pb-12">
      <div className="mx-auto max-w-6xl">
        {/* 레퍼런스 포스터 프레임 구조: 모노크롬 화이트/오프화이트 프레임 + 딥그린 포인트 */}
        <div className="relative overflow-hidden rounded-2xl border border-ink/15 bg-surface px-6 py-8 sm:px-10 sm:py-12">
          {/* 상단 포스터 메타 바 */}
          <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4 text-xs text-ink-muted">
            <span className="font-mono tracking-wider tabular-nums">( 2026 )</span>
            <span className="font-mono tracking-widest uppercase">
              Archive · {PORTFOLIO_PROFILE.englishName}
            </span>
          </div>

          {/* 대형 에디토리얼 디스플레이 타이포그래피 (레퍼런스 Design Portfolio 오마주) */}
          <div className="relative mt-6 pb-8 border-b border-hairline">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <h1 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-ink sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
                <span className="italic font-semibold">V</span>ideo{' '}
                <span
                  aria-hidden="true"
                  className="mx-0.5 inline-flex h-9 w-9 -rotate-6 items-center justify-center bg-deepgreen font-sans text-2xl font-bold text-white align-middle sm:h-12 sm:w-12 sm:text-4xl"
                >
                  P
                </span>
                ortfoli<span className="italic">o</span>
              </h1>

              <span className="inline-flex items-center gap-1.5 text-lg font-bold tracking-tight text-deepgreen sm:text-2xl">
                <span>영상</span>
                <span className="font-normal text-ink/70">〈</span>
                <span className="bg-deepgreen px-2 py-0.5 text-white">집</span>
                <span className="font-normal text-ink/70">〉</span>
              </span>

              <span
                aria-hidden="true"
                className="ml-auto hidden font-mono text-lg text-deepgreen/70 sm:inline-block"
              >
                ✦ +
              </span>
            </div>
          </div>

          {/* 메인 2열 스플릿: 좌측 아카이브 폴더 비주얼 & 소개 / 우측 대표 영상 폴더 카드 */}
          <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* 왼쪽: 레이어드 폴더 그래픽 + 소개 + CTA */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                {/* 레퍼런스의 겹쳐진 아카이브 폴더 모티브 */}
                <div
                  aria-hidden="true"
                  className="mb-7 flex items-center gap-4 border-b border-hairline pb-6"
                >
                  <div className="relative h-24 w-36 shrink-0">
                    {/* 뒤쪽 폴더 */}
                    <div className="absolute top-1 left-4 h-20 w-28 -rotate-6 rounded-md border border-ink/20 bg-surface-muted p-2">
                      <div className="absolute -top-2.5 left-2 h-3 w-10 rounded-t-sm border border-b-0 border-ink/20 bg-surface-muted" />
                      <span className="font-mono text-[9px] text-ink-subtle">01 · ARCHIVE</span>
                    </div>
                    {/* 중간 폴더 */}
                    <div className="absolute top-2.5 left-1 h-20 w-28 rotate-3 rounded-md border border-ink/25 bg-surface p-2">
                      <div className="absolute -top-2.5 left-2 h-3 w-12 rounded-t-sm border border-b-0 border-ink/25 bg-surface" />
                      <span className="font-mono text-[9px] text-ink-muted">FILM / MOTION</span>
                    </div>
                    {/* 앞쪽 딥그린 폴더 */}
                    <div className="absolute top-4 left-7 h-20 w-28 -rotate-2 rounded-md border border-deepgreen bg-deepgreen p-2.5 text-white shadow-sm">
                      <div className="absolute -top-2.5 left-2 h-3 w-11 rounded-t-sm bg-deepgreen" />
                      <p className="font-mono text-[10px] font-medium tracking-wide text-white/90">
                        {PORTFOLIO_PROFILE.name}&apos;S
                      </p>
                      <p className="mt-4 font-mono text-[9px] text-white/70">REEL 2026</p>
                    </div>
                  </div>

                  <div className="min-w-0 space-y-1.5">
                    <span className="inline-block bg-ink px-2.5 py-1 text-xs font-semibold text-white">
                      Creator · {PORTFOLIO_PROFILE.name}
                    </span>
                    <p className="font-mono text-[11px] leading-relaxed text-ink-muted">
                      · 다큐멘터리 롱폼
                      <br />
                      · AI 모션 · 리듬 컷편집
                    </p>
                  </div>
                </div>

                <h2 className="text-xl font-bold leading-snug tracking-tight text-ink text-balance sm:text-2xl">
                  {PORTFOLIO_PROFILE.headline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                  {PORTFOLIO_PROFILE.oneLiner}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenNotes(featuredProject)}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-deepgreen px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-deepgreen-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepgreen"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>대표작 작업 노트</span>
                </button>
                <a
                  href="#works"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-ink/20 bg-surface px-4 py-2.5 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors hover:border-deepgreen hover:text-deepgreen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepgreen"
                >
                  <span>전체 작업물 보기</span>
                  <ArrowDownRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* 오른쪽: 폴더 탭이 달린 대표 영상 플레이어 */}
            <div className="flex flex-col lg:col-span-7">
              {/* 폴더 상단 돌출 탭 */}
              <div className="flex items-end justify-between">
                <div className="inline-flex items-center gap-2 rounded-t-md bg-deepgreen px-3.5 py-1.5 text-xs font-medium text-white">
                  <span className="font-mono">FEATURED</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{featuredProject.orderLabel}</span>
                </div>
                <span className="pb-1 font-mono text-[11px] text-ink-subtle">
                  {featuredProject.period}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-b-xl rounded-tr-xl border border-ink/20 bg-canvas">
                <YouTubeEmbedPlayer
                  youtubeUrl={featuredProject.youtubeUrl}
                  title={featuredProject.title}
                  format={featuredProject.format}
                  customThumbnail={featuredProject.customThumbnail}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline bg-surface px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-ink">
                      {featuredProject.title}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-deepgreen whitespace-nowrap">
                    {featuredProject.role}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 하단 4열 요약 바 (모노크롬 + 사각 인덱스 스타일) */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t border-hairline pt-6 sm:grid-cols-4 sm:gap-6">
            {PORTFOLIO_PROFILE.summaryMetrics.map((item, idx) => (
              <div key={item.label} className="space-y-1">
                <p className="font-mono text-[11px] text-ink-subtle tabular-nums">
                  ({String(idx + 1).padStart(2, '0')}) {item.label}
                </p>
                <p className="text-sm font-semibold text-ink tabular-nums">
                  · {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
