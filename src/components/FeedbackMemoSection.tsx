import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { PORTFOLIO_PROFILE, type PortfolioProject } from '../data/projects';

export interface FeedbackMemoItem {
  id: string;
  targetId: string;
  targetLabel: string;
  aspect: string;
  author: string;
  content: string;
  createdAt: string;
}

interface FeedbackMemoSectionProps {
  projects: PortfolioProject[];
  selectedTargetId: string;
  onChangeTargetId: (targetId: string) => void;
}

const STORAGE_KEY = 'dahee_portfolio_feedback_memos_v1';

const ASPECT_OPTIONS = ['구성·기획', '편집·리듬', '사운드·자막', '전체 총평'] as const;

export function FeedbackMemoSection({
  projects,
  selectedTargetId,
  onChangeTargetId,
}: FeedbackMemoSectionProps) {
  const [memos, setMemos] = useState<FeedbackMemoItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [aspect, setAspect] = useState<string>(ASPECT_OPTIONS[0]);
  const [author, setAuthor] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [filterTarget, setFilterTarget] = useState<string>('all');
  const [copiedAll, setCopiedAll] = useState<boolean>(false);
  const [confirmClear, setConfirmClear] = useState<boolean>(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
    } catch {
      // 스토리지 용량 제한 등 예외 발생 시 무시
    }
  }, [memos]);

  const targetOptions = useMemo(() => {
    return [
      { id: 'overall', label: '포트폴리오 전체 총평' },
      { id: 'hero-about', label: '상단 소개 · About 구성' },
      ...projects.map((p) => ({ id: p.id, label: p.title })),
    ];
  }, [projects]);

  const selectedTargetLabel = useMemo(() => {
    return (
      targetOptions.find((t) => t.id === selectedTargetId)?.label ??
      '포트폴리오 전체 총평'
    );
  }, [targetOptions, selectedTargetId]);

  const visibleMemos = useMemo(() => {
    if (filterTarget === 'all') return memos;
    return memos.filter((memo) => memo.targetId === filterTarget);
  }, [memos, filterTarget]);

  const handleAddMemo = (e: FormEvent) => {
    e.preventDefault();
    const trimmedContent = content.trim();
    if (!trimmedContent) return;

    const now = new Date();
    const formattedDate = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

    const newItem: FeedbackMemoItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      targetId: selectedTargetId,
      targetLabel: selectedTargetLabel,
      aspect,
      author: author.trim() || '첨삭자',
      content: trimmedContent,
      createdAt: formattedDate,
    };

    setMemos((prev) => [newItem, ...prev]);
    setContent('');
    setConfirmClear(false);
  };

  const handleDeleteMemo = (id: string) => {
    setMemos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCopyAllMemos = async () => {
    if (memos.length === 0) return;

    const formattedText = [
      '[김다희 영상 포트폴리오 — 첨삭 피드백 메모]',
      '',
      ...memos.map(
        (memo, idx) =>
          `${idx + 1}. [${memo.targetLabel} / ${memo.aspect}] (${memo.author} · ${memo.createdAt})\n   ${memo.content}`,
      ),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formattedText);
      setCopiedAll(true);
      window.setTimeout(() => setCopiedAll(false), 2200);
    } catch {
      setCopiedAll(false);
    }
  };

  const handleClearAll = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setMemos([]);
    setConfirmClear(false);
  };

  return (
    <section id="feedback" className="bg-canvas px-4 pt-8 pb-12 sm:px-8 sm:pt-10 sm:pb-16">
      <div className="mx-auto max-w-6xl">
        {/* 레퍼런스 하단 'Thank You' 포스터 프레임 */}
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-surface px-6 py-8 sm:px-10 sm:py-12">
          {/* 상단 Thank You 디스플레이 헤더 + 액션 바 */}
          <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-7 md:flex-row md:items-end">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                <h2 className="font-[family-name:var(--font-display)] text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                  Than
                  <span
                    aria-hidden="true"
                    className="mx-0.5 inline-flex h-8 w-8 rotate-6 items-center justify-center bg-deepgreen font-sans text-xl font-bold text-white align-middle sm:h-10 sm:w-10 sm:text-3xl"
                  >
                    k
                  </span>{' '}
                  <span className="italic font-semibold">Y</span>ou
                </h2>
                <span className="text-base font-bold text-deepgreen sm:text-lg">
                  〈 첨삭 · 피드백 메모 〉
                </span>
              </div>
              <p className="mt-2.5 text-sm text-ink-muted">
                작품별·섹션별 코멘트를 남겨두고 한 번에 복사해 전달할 수 있습니다. (현재 브라우저에 자동 임시저장됩니다)
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyAllMemos}
                disabled={memos.length === 0}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-ink/20 bg-surface px-3.5 py-2 text-xs font-medium text-ink whitespace-nowrap shrink-0 transition-colors hover:border-deepgreen hover:text-deepgreen disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-deepgreen"
              >
                {copiedAll ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-deepgreen" aria-hidden="true" />
                    <span className="text-deepgreen">전체 피드백 복사 완료</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>전체 메모 복사하기</span>
                  </>
                )}
              </button>

              {memos.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAll}
                  className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-deepgreen ${
                    confirmClear
                      ? 'border-ink bg-ink text-white'
                      : 'border-ink/20 bg-surface text-ink-muted hover:bg-surface-muted hover:text-ink'
                  }`}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{confirmClear ? '한 번 더 누르면 초기화' : '목록 비우기'}</span>
                </button>
              )}
            </div>
          </div>

          {/* 12열 메모 작성 & 목록 */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* 왼쪽: 메모 폴더 입력 폼 */}
            <form
              onSubmit={handleAddMemo}
              className="flex flex-col justify-between rounded-xl border border-ink/20 bg-canvas p-6 lg:col-span-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-hairline pb-3">
                  <span className="inline-block bg-deepgreen px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                    REVIEW NOTE
                  </span>
                  <span className="font-mono text-[11px] text-ink-subtle">( 2026 )</span>
                </div>

                <div>
                  <label
                    htmlFor="memo-target"
                    className="block text-xs font-medium text-ink-muted"
                  >
                    대상 작품 / 섹션
                  </label>
                  <select
                    id="memo-target"
                    value={selectedTargetId}
                    onChange={(e) => onChangeTargetId(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-md border border-ink/20 bg-surface px-3 text-sm text-ink focus:border-deepgreen focus:outline-none"
                  >
                    {targetOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="memo-aspect"
                      className="block text-xs font-medium text-ink-muted"
                    >
                      피드백 항목
                    </label>
                    <select
                      id="memo-aspect"
                      value={aspect}
                      onChange={(e) => setAspect(e.target.value)}
                      className="mt-1.5 h-10 w-full rounded-md border border-ink/20 bg-surface px-3 text-sm text-ink focus:border-deepgreen focus:outline-none"
                    >
                      {ASPECT_OPTIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="memo-author"
                      className="block text-xs font-medium text-ink-muted"
                    >
                      작성자 (선택)
                    </label>
                    <input
                      id="memo-author"
                      type="text"
                      value={author}
                      onChange={(e) => setAuthor(e.target.value)}
                      placeholder="예: 홍길동 멘토"
                      className="mt-1.5 h-10 w-full rounded-md border border-ink/20 bg-surface px-3 text-sm text-ink placeholder:text-ink-subtle focus:border-deepgreen focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="memo-content"
                    className="block text-xs font-medium text-ink-muted"
                  >
                    코멘트 내용
                  </label>
                  <textarea
                    id="memo-content"
                    rows={4}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="예: 00:42 구간 컷 전환 템포가 깔끔합니다. 초반 타이틀 폰트 크기만 조금 더 키우면 가독성이 좋아질 것 같습니다."
                    className="mt-1.5 w-full resize-y rounded-md border border-ink/20 bg-surface p-3 text-sm leading-relaxed text-ink placeholder:text-ink-subtle focus:border-deepgreen focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={!content.trim()}
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-deepgreen px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-deepgreen-hover disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deepgreen"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>메모 저장하기</span>
              </button>
            </form>

            {/* 오른쪽: 저장된 피드백 목록 */}
            <div className="flex flex-col rounded-xl border border-ink/20 bg-canvas p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
                <div className="flex items-center gap-2">
                  <span className="inline-block bg-ink px-2.5 py-0.5 font-mono text-[11px] font-medium text-white">
                    MEMO LOG
                  </span>
                  <span className="font-mono text-xs font-semibold text-deepgreen tabular-nums">
                    {visibleMemos.length}건
                  </span>
                </div>

                <select
                  aria-label="대상별 메모 필터"
                  value={filterTarget}
                  onChange={(e) => setFilterTarget(e.target.value)}
                  className="h-9 max-w-[220px] rounded-md border border-ink/20 bg-surface px-2.5 text-xs text-ink focus:border-deepgreen focus:outline-none"
                >
                  <option value="all">전체 보기 ({memos.length})</option>
                  {targetOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {visibleMemos.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center py-14 text-center">
                  <div className="mb-3 flex h-12 w-14 items-center justify-center rounded-md border border-dashed border-ink/25 bg-surface font-mono text-xs text-ink-subtle">
                    MEMO
                  </div>
                  <p className="text-sm font-medium text-ink-muted">
                    아직 작성된 첨삭 메모가 없습니다.
                  </p>
                  <p className="mt-1 text-xs text-ink-subtle">
                    왼쪽에서 작품이나 섹션을 선택해 피드백을 남겨보세요.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-hairline">
                  {visibleMemos.map((memo) => (
                    <li key={memo.id} className="py-4 first:pt-4 last:pb-0">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-xs">
                            <span className="bg-deepgreen/10 px-1.5 py-0.5 font-semibold text-deepgreen">
                              {memo.targetLabel}
                            </span>
                            <span aria-hidden="true" className="text-ink-subtle">
                              ·
                            </span>
                            <span className="text-ink-muted">{memo.aspect}</span>
                            <span aria-hidden="true" className="text-ink-subtle">
                              ·
                            </span>
                            <span className="text-ink-subtle">{memo.author}</span>
                          </div>
                          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-ink">
                            {memo.content}
                          </p>
                          <p className="mt-2 font-mono text-[11px] text-ink-subtle tabular-nums">
                            {memo.createdAt}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleDeleteMemo(memo.id)}
                          aria-label="메모 삭제"
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-ink-subtle transition-colors hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-deepgreen"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* 레퍼런스 하단 엔딩 마크('完.') + 사각 연락처 라벨 바 */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-hairline pt-7 sm:flex-row sm:items-end">
            <div className="flex items-baseline gap-3">
              <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-ink sm:text-4xl">
                End<span className="text-deepgreen">.</span>
              </span>
              <span className="font-mono text-xs text-ink-subtle">
                THANK YOU FOR WATCHING · {PORTFOLIO_PROFILE.englishName.toUpperCase()}
              </span>
            </div>

            <div className="flex flex-col items-start gap-1.5 text-xs sm:items-end">
              <div className="flex items-center gap-2">
                <span className="bg-deepgreen px-2 py-0.5 font-mono text-[11px] text-white">
                  email
                </span>
                <span className="font-mono text-ink">{PORTFOLIO_PROFILE.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-ink px-2 py-0.5 font-mono text-[11px] text-white">
                  archive
                </span>
                <span className="font-mono text-ink-muted">
                  ( 2026 ) {PORTFOLIO_PROFILE.name}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
