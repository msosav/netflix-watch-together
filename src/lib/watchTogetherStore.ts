import {
  CATALOG,
  CATALOG_BY_ID,
  type DurationBucket,
  type Genre,
  type MediaType,
  type Mood,
  type TitleItem,
} from '../data/catalog';

export interface Participant {
  id: string;
  name: string;
  color: string;
}

export interface FilterState {
  mediaType: MediaType | null;
  genres: Genre[];
  moods: Mood[];
  duration: DurationBucket | null;
}

export interface WatchTogetherState {
  participants: Participant[];
  filters: FilterState;
  shortlistIds: string[];
  shuffleSeed: number;
  votes: Record<string, [string, string, string]>;
  tieBreakerWinnerId: string | null;
}

export interface LeaderboardEntry {
  item: TitleItem;
  points: number;
  votesCount: number;
  firstCount: number;
  secondCount: number;
  thirdCount: number;
  rank: number;
}

export interface LeaderboardResult {
  entries: LeaderboardEntry[];
  tiedForFirst: LeaderboardEntry[];
  isTie: boolean;
  totalVoters: number;
}

const STORAGE_KEY = 'netflix_watch_together_v1';

export const AVATAR_COLORS = [
  '#5468B5',
  '#E50914',
  '#0D9488',
  '#D97706',
  '#7C3AED',
  '#DB2777',
  '#2563EB',
  '#16A34A',
];

export const DEFAULT_PARTICIPANTS: Participant[] = [
  { id: 'p-alex', name: 'Alex', color: '#5468B5' },
  { id: 'p-sam', name: 'Sam', color: '#E50914' },
  { id: 'p-jordan', name: 'Jordan', color: '#0D9488' },
];

export const DEFAULT_FILTERS: FilterState = {
  mediaType: null,
  genres: [],
  moods: [],
  duration: null,
};

export const DEFAULT_SHORTLIST_IDS = [
  'the-wedding-mixup',
  'office-escape',
  'pizza-heist',
  'my-neighbor-the-ghost',
  'road-trip-to-nowhere',
];

export function createDefaultState(): WatchTogetherState {
  return {
    participants: DEFAULT_PARTICIPANTS.map((p) => ({ ...p })),
    filters: {
      mediaType: null,
      genres: [],
      moods: [],
      duration: null,
    },
    shortlistIds: [...DEFAULT_SHORTLIST_IDS],
    shuffleSeed: 0,
    votes: {},
    tieBreakerWinnerId: null,
  };
}

export function loadState(): WatchTogetherState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<WatchTogetherState>;
    const defaults = createDefaultState();
    return {
      participants:
        Array.isArray(parsed.participants) && parsed.participants.length > 0
          ? parsed.participants
          : defaults.participants,
      filters: {
        mediaType: parsed.filters?.mediaType ?? null,
        genres: Array.isArray(parsed.filters?.genres) ? parsed.filters.genres : [],
        moods: Array.isArray(parsed.filters?.moods) ? parsed.filters.moods : [],
        duration: parsed.filters?.duration ?? null,
      },
      shortlistIds:
        Array.isArray(parsed.shortlistIds) && parsed.shortlistIds.length > 0
          ? parsed.shortlistIds.filter((id) => Boolean(CATALOG_BY_ID[id]))
          : defaults.shortlistIds,
      shuffleSeed: typeof parsed.shuffleSeed === 'number' ? parsed.shuffleSeed : 0,
      votes: parsed.votes && typeof parsed.votes === 'object' ? parsed.votes : {},
      tieBreakerWinnerId: parsed.tieBreakerWinnerId ?? null,
    };
  } catch {
    return createDefaultState();
  }
}

export function saveState(state: WatchTogetherState): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing.
  }
}

export function hasAnyFilter(filters: FilterState): boolean {
  return Boolean(
    filters.mediaType ||
      filters.genres.length > 0 ||
      filters.moods.length > 0 ||
      filters.duration
  );
}

export function formatSelectedFilters(filters: FilterState): string[] {
  const pills: string[] = [];
  if (filters.genres.length > 0) pills.push(...filters.genres);
  if (filters.moods.length > 0) pills.push(...filters.moods);
  if (filters.duration) pills.push(filters.duration);
  if (filters.mediaType) pills.push(filters.mediaType);
  return pills;
}

export interface ShortlistSelection {
  exactMatches: TitleItem[];
  shortlist: Array<{ item: TitleItem; exact: boolean }>;
  totalExactCount: number;
}

function deterministicRotate<T>(arr: T[], seed: number): T[] {
  if (arr.length <= 1 || seed === 0) return arr;
  const copy = [...arr];
  // Simple deterministic Fisher-Yates shuffle based on seed so "Shuffle picks" gives genuine variety
  let s = (seed * 2654435761) >>> 0;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function scoreTitleAgainstFilters(item: TitleItem, filters: FilterState): {
  exact: boolean;
  score: number;
} {
  let activeCriteria = 0;
  let matchedCriteria = 0;
  let bonus = 0;

  if (filters.mediaType) {
    activeCriteria += 1;
    if (item.type === filters.mediaType) {
      matchedCriteria += 1;
    }
  }

  if (filters.genres.length > 0) {
    activeCriteria += 1;
    const overlap = filters.genres.filter((g) => item.genres.includes(g)).length;
    if (overlap > 0) {
      matchedCriteria += 1;
      bonus += overlap * 0.25;
    }
  }

  if (filters.moods.length > 0) {
    activeCriteria += 1;
    const overlap = filters.moods.filter((m) => item.moods.includes(m)).length;
    if (overlap > 0) {
      matchedCriteria += 1;
      bonus += overlap * 0.2;
    }
  }

  if (filters.duration) {
    activeCriteria += 1;
    if (item.durationBucket === filters.duration) {
      matchedCriteria += 1;
    }
  }

  if (activeCriteria === 0) {
    return { exact: true, score: item.matchPercent / 100 };
  }

  const exact = matchedCriteria === activeCriteria;
  return {
    exact,
    score: matchedCriteria * 10 + bonus + item.matchPercent / 1000,
  };
}

export function selectShortlist(filters: FilterState, shuffleSeed = 0): ShortlistSelection {
  const scored = CATALOG.map((item) => ({
    item,
    ...scoreTitleAgainstFilters(item, filters),
  }));

  const exactPool = scored.filter((entry) => entry.exact);
  const partialPool = scored
    .filter((entry) => !entry.exact)
    .sort((a, b) => b.score - a.score);

  const orderedExact =
    shuffleSeed === 0
      ? exactPool.sort((a, b) => b.score - a.score)
      : deterministicRotate(exactPool, shuffleSeed);

  const shortlist: Array<{ item: TitleItem; exact: boolean }> = [];
  for (const entry of orderedExact) {
    if (shortlist.length >= 5) break;
    shortlist.push({ item: entry.item, exact: true });
  }

  if (shortlist.length < 5) {
    const orderedPartial =
      shuffleSeed === 0 ? partialPool : deterministicRotate(partialPool.slice(0, 12), shuffleSeed);
    for (const entry of orderedPartial) {
      if (shortlist.length >= 5) break;
      shortlist.push({ item: entry.item, exact: false });
    }
  }

  return {
    exactMatches: exactPool.map((e) => e.item),
    shortlist,
    totalExactCount: exactPool.length,
  };
}

export function computeLeaderboard(
  shortlistIds: string[],
  participants: Participant[],
  votes: Record<string, [string, string, string]>
): LeaderboardResult {
  const validIds = shortlistIds.filter((id) => Boolean(CATALOG_BY_ID[id]));
  const map = new Map<string, LeaderboardEntry>();

  for (const id of validIds) {
    map.set(id, {
      item: CATALOG_BY_ID[id],
      points: 0,
      votesCount: 0,
      firstCount: 0,
      secondCount: 0,
      thirdCount: 0,
      rank: 1,
    });
  }

  let totalVoters = 0;
  for (const participant of participants) {
    const picks = votes[participant.id];
    if (!picks || picks.length < 3) continue;
    totalVoters += 1;
    const weights = [3, 2, 1] as const;
    picks.forEach((titleId, idx) => {
      const entry = map.get(titleId);
      if (!entry) return;
      entry.points += weights[idx] ?? 0;
      entry.votesCount += 1;
      if (idx === 0) entry.firstCount += 1;
      if (idx === 1) entry.secondCount += 1;
      if (idx === 2) entry.thirdCount += 1;
    });
  }

  const entriesByPoints = Array.from(map.values()).sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.votesCount !== a.votesCount) return b.votesCount - a.votesCount;
    return a.item.title.localeCompare(b.item.title);
  });

  for (let i = 0; i < entriesByPoints.length; i++) {
    if (i > 0 && entriesByPoints[i].points === entriesByPoints[i - 1].points) {
      entriesByPoints[i].rank = entriesByPoints[i - 1].rank;
    } else {
      entriesByPoints[i].rank = i + 1;
    }
  }

  const topPoints = entriesByPoints[0]?.points ?? 0;
  const tiedForFirst =
    totalVoters > 0 && topPoints > 0
      ? entriesByPoints.filter((e) => e.points === topPoints)
      : entriesByPoints.slice(0, 1);

  return {
    entries: entriesByPoints,
    tiedForFirst,
    isTie: totalVoters > 0 && tiedForFirst.length > 1,
    totalVoters,
  };
}

export function pickNextAvatarColor(existing: Participant[]): string {
  const used = new Set(existing.map((p) => p.color));
  for (const color of AVATAR_COLORS) {
    if (!used.has(color)) return color;
  }
  return AVATAR_COLORS[existing.length % AVATAR_COLORS.length];
}
