import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/projects';

const AVAILABLE_TOOLS = [
  { code: 'PR', label: '프리미어 프로' },
  { code: 'AE', label: '애프터 이펙트' },
  { code: 'AI', label: '일러스트레이터' },
  { code: 'PS', label: '포토샵' },
  { code: 'CC', label: '캡컷' },
] as const;

export function AboutSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section id="about" className="bg-canvas px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        {/* 레퍼런스 중단 'About me' 포스터 프레임 */}
        <div className="relative overflow-hidden rounded-2xl border border-ink/15 bg-surface px-6 py-8 sm:px-10 sm:py-12">
          {/* 상단 타이틀 + 우측 퀵 연락처 헤더 */}
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-7 md:flex-row md:items-end">
            <div className="flex items-baseline gap-2.5">
              <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                <span className="italic font-semibold">A</span>bout me
              </h2>
              <span aria-hidden="true" className="font-mono text-base text-deepgreen">
                ✦ +
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 text-xs sm:grid-cols-2 sm:gap-8">
              <div>
                <p className="font-mono text-[11px] text-ink-subtle">YouTube Channel</p>
                <a
                  href={PORTFOLIO_PROFILE.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-deepgreen"
                >
                  <span>{PORTFOLIO_PROFILE.channelLabel}</span>
                  <ExternalLink className="h-3 w-3 text-deepgreen" aria-hidden="true" />
                </a>
              </div>
              <div>
                <p className="font-mono text-[11px] text-ink-subtle">Email</p>
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="mt-1 block font-mono font-medium text-ink transition-colors hover:text-deepgreen"
                >
                  {PORTFOLIO_PROFILE.email}
                </a>
              </div>
            </div>
          </div>

          {/* 본문 12열 그리드 */}
          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* 왼쪽: 사각 라벨 바 + 소개 + 사각 툴 모노그램 + 핵심 역량 */}
            <div className="space-y-8 lg:col-span-7">
              <div>
                <span className="inline-block bg-deepgreen px-3 py-1 text-xs font-semibold text-white">
                  {PORTFOLIO_PROFILE.name} · {PORTFOLIO_PROFILE.englishName}
                </span>

                <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                  {PORTFOLIO_PROFILE.aboutIntro}
                </p>

                {/* 레퍼런스 PS AI AE 사각 툴 블록 오마주 */}
                <div className="mt-5 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-1 font-mono text-[11px] text-ink-subtle">TOOLS</span>
                    {AVAILABLE_TOOLS.map((tool, index) => (
                      <span
                        key={tool.code}
                        title={tool.label}
                        className={`inline-flex h-7 min-w-[2rem] items-center justify-center px-2 font-mono text-xs font-semibold tracking-tight ${
                          index === 0
                            ? 'bg-deepgreen text-white'
                            : 'border border-ink/25 bg-canvas text-ink'
                        }`}
                      >
                        {tool.code}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-ink-muted">
                    {AVAILABLE_TOOLS.map((tool) => tool.label).join(' · ')}
                  </p>
                </div>
              </div>

              <div>
                <span className="inline-block bg-ink px-3 py-1 text-xs font-semibold text-white">
                  Core Capabilities · 핵심 역량
                </span>

                <div className="mt-4 divide-y divide-hairline border-t border-b border-hairline">
                  {PORTFOLIO_PROFILE.capabilities.map((cap, index) => (
                    <div
                      key={cap.title}
                      className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                    >
                      <div className="flex items-baseline gap-2.5 sm:col-span-5">
                        <span className="font-mono text-xs font-semibold text-deepgreen tabular-nums">
                          · {String(index + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-sm font-bold text-ink">{cap.title}</h3>
                      </div>
                      <p className="text-xs leading-relaxed text-ink-muted sm:col-span-7 sm:text-sm">
                        {cap.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 오른쪽: 레퍼런스 'Pick Me!' 폴더 포켓 오마주 + 이메일 복사 액션 */}
            <div className="flex flex-col items-center justify-center rounded-xl border border-hairline bg-canvas px-6 py-10 lg:col-span-5">
              {/* 기울어진 아카이브 포켓 그래픽 */}
              <div className="relative mx-auto h-56 w-60 select-none" aria-hidden="true">
                {/* 삐죽 나와 있는 카드 시트 */}
                <div className="absolute top-1 left-7 h-40 w-44 rotate-3 rounded-md border border-ink/20 bg-surface p-4 shadow-xs">
                  <div className="flex items-center justify-between border-b border-hairline pb-2">
                    <span className="font-mono text-[10px] font-semibold text-deepgreen">
                      PORTFOLIO ID
                    </span>
                    <span className="font-mono text-[10px] text-ink-subtle tabular-nums">
                      2026
                    </span>
                  </div>
                  <p className="mt-3 font-[family-name:var(--font-display)] text-xl font-bold italic text-ink">
                    {PORTFOLIO_PROFILE.englishName}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    영상 연출 · 컷편집 · AI 모션
                  </p>
                </div>

                {/* 앞쪽 딥그린 기울어진 포켓 */}
                <div className="absolute bottom-2 left-3 h-28 w-52 -rotate-6 rounded-lg border border-deepgreen bg-deepgreen p-4 text-white shadow-sm">
                  <div className="flex items-start justify-between">
                    <span className="text-base font-bold tracking-tight">
                      {PORTFOLIO_PROFILE.name}
                    </span>
                    <span className="font-mono text-xs text-white/75">+</span>
                  </div>
                  <p className="mt-6 text-right font-[family-name:var(--font-display)] text-sm italic tracking-wide text-white/90">
                    Pick Me!
                  </p>
                </div>
              </div>

              {/* 실용적인 연락 액션 */}
              <div className="mt-4 flex w-full max-w-xs flex-col gap-2.5">
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-ink px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-deepgreen focus-visible:outline-2 focus-visible:outline-deepgreen sm:text-sm"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono">{PORTFOLIO_PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-md border border-ink/20 bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-deepgreen hover:text-deepgreen focus-visible:outline-2 focus-visible:outline-deepgreen"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-deepgreen" aria-hidden="true" />
                      <span className="text-deepgreen">이메일 주소가 복사되었습니다</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>이메일 주소 복사하기</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
