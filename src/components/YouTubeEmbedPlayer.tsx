import { useMemo, useState } from 'react';
import { AlertCircle, ExternalLink, Play } from 'lucide-react';
import type { VideoFormat } from '../data/projects';
import { parseYouTubeUrl } from '../utils/youtube';

interface YouTubeEmbedPlayerProps {
  youtubeUrl: string;
  title: string;
  format?: VideoFormat;
  customThumbnail?: string;
  autoActivate?: boolean;
  /** 모달 등 큰 뷰포트에서 9:16 플레이어를 조금 더 크게 보여줄 때 사용 */
  variant?: 'card' | 'modal';
}

export function YouTubeEmbedPlayer({
  youtubeUrl,
  title,
  format,
  customThumbnail,
  autoActivate = false,
  variant = 'card',
}: YouTubeEmbedPlayerProps) {
  const parsed = useMemo(() => parseYouTubeUrl(youtubeUrl), [youtubeUrl]);
  const [isPlaying, setIsPlaying] = useState(autoActivate);
  const [thumbStage, setThumbStage] = useState<'custom' | 'maxres' | 'hq' | 'fallback'>(
    customThumbnail ? 'custom' : 'maxres',
  );

  const isVertical = format ? format === 'short' : parsed.isShort;

  // 세로형(9:16) 숏폼은 화면 높이를 과도하게 점유하지 않도록 중앙 정렬된 고정 높이 세로 프레임으로 감쌉니다.
  const frameClassName = isVertical
    ? variant === 'modal'
      ? 'aspect-[9/16] h-[420px] sm:h-[480px] max-h-[68vh] w-auto mx-auto'
      : 'aspect-[9/16] h-[320px] sm:h-[340px] w-auto mx-auto'
    : 'aspect-video w-full';

  const stageWrapperClassName = isVertical
    ? 'w-full bg-ink py-4 px-4 flex items-center justify-center'
    : 'w-full bg-ink';

  if (!parsed.isValid || !parsed.embedUrl) {
    return (
      <div className={stageWrapperClassName}>
        <div
          className={`flex flex-col items-center justify-center bg-surface-muted px-6 py-8 text-center ${frameClassName}`}
        >
          <AlertCircle className="mb-2.5 h-6 w-6 text-ink-muted" aria-hidden="true" />
          <p className="text-sm font-medium text-ink">영상을 불러올 수 없습니다</p>
          <p className="mt-1 text-xs text-ink-muted">
            {parsed.errorReason ?? '유튜브 URL 형식을 확인해 주세요.'}
          </p>
        </div>
      </div>
    );
  }

  const autoplaySrc = isPlaying
    ? `${parsed.embedUrl}${parsed.embedUrl.includes('?') ? '&' : '?'}autoplay=1`
    : parsed.embedUrl;

  if (isPlaying) {
    return (
      <div className={stageWrapperClassName}>
        <div
          className={`relative overflow-hidden bg-black ${
            isVertical ? 'rounded-lg border border-white/15 shadow-lg' : ''
          } ${frameClassName}`}
        >
          <iframe
            src={autoplaySrc}
            title={title}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </div>
    );
  }

  const activeThumbUrl =
    thumbStage === 'custom' && customThumbnail
      ? customThumbnail
      : thumbStage === 'maxres'
        ? parsed.thumbnailUrl
        : thumbStage === 'hq'
          ? parsed.fallbackThumbnailUrl
          : null;

  const handleImageError = () => {
    setThumbStage((prev) => {
      if (prev === 'custom') return 'maxres';
      if (prev === 'maxres') return 'hq';
      return 'fallback';
    });
  };

  return (
    <div className={stageWrapperClassName}>
      <div
        className={`group relative overflow-hidden bg-ink ${
          isVertical ? 'rounded-lg border border-white/15 shadow-md' : ''
        } ${frameClassName}`}
      >
        {activeThumbUrl ? (
          <img
            src={activeThumbUrl}
            alt={`${title} 썸네일`}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={handleImageError}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-ink px-4 text-center text-surface">
            <span className="font-mono text-[11px] tracking-wider text-surface/60">
              {isVertical ? 'SHORTS 9:16' : 'VIDEO PREVIEW'}
            </span>
            <p className="mt-2 max-w-[14rem] text-xs font-medium text-surface/90 text-balance">
              {title}
            </p>
          </div>
        )}

        {/* 가독성과 모노크롬 무드를 유지하는 절제된 스크림 */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/10 transition-opacity duration-200 group-hover:from-black/60"
          aria-hidden="true"
        />

        {/* 비율 표시 배지 (9:16 숏폼 식별용) */}
        {isVertical && (
          <span className="pointer-events-none absolute top-2.5 left-2.5 bg-black/70 px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-white/90">
            9:16 SHORTS
          </span>
        )}

        {/* 클릭 시 실제 iframe 로드 */}
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`${title} 영상 재생`}
          className="absolute inset-0 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-deepgreen text-white shadow-sm transition-transform duration-200 ease-out group-hover:scale-105 group-hover:bg-deepgreen-hover sm:h-13 sm:w-13">
            <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
          </span>
        </button>

        {/* 외부 유튜브 링크 보조 접근 */}
        {parsed.watchUrl && (
          <a
            href={parsed.watchUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${title} 유튜브에서 보기`}
            className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-sm bg-black/70 px-2 py-1 font-mono text-[10px] text-white/90 transition-colors hover:bg-black/90 focus-visible:outline-2 focus-visible:outline-white"
          >
            <span>YouTube</span>
            <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
