export interface ParsedYouTubeVideo {
  isValid: boolean;
  videoId: string | null;
  embedUrl: string | null;
  watchUrl: string | null;
  thumbnailUrl: string | null;
  fallbackThumbnailUrl: string | null;
  isShort: boolean;
  errorReason?: string;
}

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

function parseStartSeconds(rawTime: string | null): number | null {
  if (!rawTime) return null;
  if (/^\d+$/.test(rawTime)) {
    return Number(rawTime);
  }
  const match = rawTime.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/i);
  if (!match) return null;
  const hours = Number(match[1] ?? 0);
  const minutes = Number(match[2] ?? 0);
  const seconds = Number(match[3] ?? 0);
  const total = hours * 3600 + minutes * 60 + seconds;
  return total > 0 ? total : null;
}

/**
 * watch, youtu.be, shorts, live, embed 등 다양한 유튜브 URL을 안전하게 파싱해
 * 임베드 URL과 썸네일 URL로 변환합니다. 잘못된 URL이 입력되어도 예외를 던지지 않습니다.
 */
export function parseYouTubeUrl(rawUrl: string | undefined | null): ParsedYouTubeVideo {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return {
      isValid: false,
      videoId: null,
      embedUrl: null,
      watchUrl: null,
      thumbnailUrl: null,
      fallbackThumbnailUrl: null,
      isShort: false,
      errorReason: '유튜브 URL이 입력되지 않았습니다.',
    };
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return {
      isValid: false,
      videoId: null,
      embedUrl: null,
      watchUrl: null,
      thumbnailUrl: null,
      fallbackThumbnailUrl: null,
      isShort: false,
      errorReason: '유튜브 URL이 비어 있습니다.',
    };
  }

  // 순수 11자리 영상 ID만 입력된 경우 허용
  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return buildValidResult(trimmed, false, null);
  }

  let parsed: URL;
  try {
    const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    parsed = new URL(withProtocol);
  } catch {
    return {
      isValid: false,
      videoId: null,
      embedUrl: null,
      watchUrl: null,
      thumbnailUrl: null,
      fallbackThumbnailUrl: null,
      isShort: false,
      errorReason: '올바른 URL 형식이 아닙니다.',
    };
  }

  const hostname = parsed.hostname.replace(/^www\./i, '').toLowerCase();
  const isShortDomain = hostname === 'youtu.be';
  const isYoutubeDomain =
    hostname === 'youtube.com' ||
    hostname === 'm.youtube.com' ||
    hostname === 'music.youtube.com' ||
    hostname === 'youtube-nocookie.com';

  if (!isShortDomain && !isYoutubeDomain) {
    return {
      isValid: false,
      videoId: null,
      embedUrl: null,
      watchUrl: null,
      thumbnailUrl: null,
      fallbackThumbnailUrl: null,
      isShort: false,
      errorReason: '유튜브 도메인(youtube.com 또는 youtu.be)이 아닙니다.',
    };
  }

  let candidateId: string | null = null;
  let isShort = false;
  const pathSegments = parsed.pathname.split('/').filter(Boolean);

  if (isShortDomain) {
    candidateId = pathSegments[0] ?? null;
  } else {
    const vParam = parsed.searchParams.get('v');
    if (vParam) {
      candidateId = vParam;
    } else if (pathSegments.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(pathSegments[0])) {
      candidateId = pathSegments[1];
      if (pathSegments[0] === 'shorts') {
        isShort = true;
      }
    }
  }

  if (!candidateId || !YOUTUBE_ID_REGEX.test(candidateId)) {
    return {
      isValid: false,
      videoId: null,
      embedUrl: null,
      watchUrl: null,
      thumbnailUrl: null,
      fallbackThumbnailUrl: null,
      isShort: false,
      errorReason: '유효한 11자리 유튜브 영상 ID를 찾을 수 없습니다.',
    };
  }

  const startSeconds = parseStartSeconds(
    parsed.searchParams.get('t') ?? parsed.searchParams.get('start'),
  );

  return buildValidResult(candidateId, isShort, startSeconds);
}

function buildValidResult(
  videoId: string,
  isShort: boolean,
  startSeconds: number | null,
): ParsedYouTubeVideo {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
  });
  if (startSeconds && startSeconds > 0) {
    params.set('start', String(startSeconds));
  }

  return {
    isValid: true,
    videoId,
    embedUrl: `https://www.youtube.com/embed/${videoId}?${params.toString()}`,
    watchUrl: `https://www.youtube.com/watch?v=${videoId}`,
    thumbnailUrl: `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
    fallbackThumbnailUrl: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
    isShort,
  };
}
