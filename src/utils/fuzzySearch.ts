import type { MenuItem } from '../data/menu';

/**
 * Common Indian / Indo-Chinese spelling variants & phonetic normalization
 * so typos like "chiken lolipop", "pneer chily", "hakaa nodles", "biriyani",
 * "schezwan", "manchurin" match verified menu items accurately.
 */
const PHONETIC_REPLACEMENTS: [RegExp, string][] = [
  [/ph/g, 'f'],
  [/chilly|chili|chilli/g, 'chilli'],
  [/lolly\s*pop|loli\s*pop|lollipops|lollipop/g, 'lollipop'],
  [/panir|paner|pneer|panneer/g, 'paneer'],
  [/chiken|chikn|chckn|chikan/g, 'chicken'],
  [/biriyani|briyani|birani|beryani/g, 'biryani'],
  [/schejwan|schezwan|szechwan|sezwan|shezwan/g, 'schezwan'],
  [/nodles|nodels|noodls|nudles/g, 'noodles'],
  [/chomin|chowmin|chaumin|chawmin|chowmein/g, 'chowmein'],
  [/manchurin|manchuriyan|manchurian/g, 'manchurian'],
  [/krispy|crispi/g, 'crispy'],
  [/grlic|garlik/g, 'garlic'],
  [/mushrom|mashroom|mashrum/g, 'mushroom'],
  [/fried\s*rice|fride\s*rice|fry\s*rice/g, 'friedrice'],
  [/spring\s*roll|springrol/g, 'springroll'],
  [/haka|haaka/g, 'hakka'],
  [/tandori|tanduri/g, 'tandoori'],
  [/tika|tikkaa/g, 'tikka'],
  [/veg\./g, 'veg'],
  [/b\/l/g, 'boneless'],
];

export function normalizeFoodTerm(input: string): string {
  let s = input.toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
  for (const [pattern, replacement] of PHONETIC_REPLACEMENTS) {
    s = s.replace(pattern, replacement);
  }
  return s.replace(/\s+/g, ' ').trim();
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  if (Math.abs(a.length - b.length) > 3) return 4;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);
  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

export interface SearchMatch {
  item: MenuItem;
  score: number;
  usedFuzzy: boolean;
}

export function searchMenuItems(
  items: MenuItem[],
  rawQuery: string,
  pureVegOnly = false
): SearchMatch[] {
  const pool = pureVegOnly ? items.filter((m) => m.dietary === 'veg') : items;
  const qRaw = rawQuery.trim().toLowerCase();
  if (!qRaw) return [];

  const qNorm = normalizeFoodTerm(qRaw);
  const qTokens = qNorm.split(' ').filter((t) => t.length > 0);
  if (qTokens.length === 0) return [];

  const scored: SearchMatch[] = [];

  for (const item of pool) {
    const nameLower = item.name.toLowerCase();
    const nameNorm = normalizeFoodTerm(item.name);
    const descNorm = normalizeFoodTerm(item.description);
    const catNorm = normalizeFoodTerm(item.category.replace(/-/g, ' '));
    const haystackWords = `${nameNorm} ${catNorm} ${descNorm}`.split(' ').filter(Boolean);
    const nameWords = nameNorm.split(' ').filter(Boolean);

    let score = 0;
    let matchedTokens = 0;
    let usedFuzzy = false;

    // Exact phrase match bonus
    if (nameLower.includes(qRaw) || nameNorm.includes(qNorm)) {
      score += nameLower.startsWith(qRaw) ? 100 : 75;
    }

    for (const qt of qTokens) {
      if (nameNorm.includes(qt)) {
        score += 36;
        matchedTokens++;
        continue;
      }
      if (catNorm.includes(qt) || descNorm.includes(qt)) {
        score += 18;
        matchedTokens++;
        continue;
      }

      // Fuzzy match against name words first, then full haystack
      let bestDist = 99;
      for (const nw of nameWords) {
        if (qt.length < 3 && nw[0] !== qt[0]) continue;
        const d = levenshtein(qt, nw);
        if (d < bestDist) bestDist = d;
        // Prefix typo allowance (e.g., "loll" vs "lollipop")
        if (nw.length > qt.length && levenshtein(qt, nw.slice(0, qt.length)) <= 1 && qt.length >= 3) {
          bestDist = Math.min(bestDist, 1);
        }
      }
      if (bestDist === 99 || bestDist > 2) {
        for (const hw of haystackWords) {
          if (qt.length < 4) continue;
          const d = levenshtein(qt, hw);
          if (d < bestDist) bestDist = d;
        }
      }

      const maxAllowed = qt.length <= 3 ? 1 : qt.length <= 6 ? 2 : 3;
      if (bestDist <= maxAllowed) {
        score += Math.max(10, 28 - bestDist * 7);
        matchedTokens++;
        usedFuzzy = true;
      }
    }

    if (matchedTokens === qTokens.length || (qTokens.length > 1 && matchedTokens >= qTokens.length - 1 && score >= 30)) {
      if (item.isBestseller) score += 6;
      if (item.priceVerified) score += 4;
      scored.push({ item, score, usedFuzzy: usedFuzzy && !nameLower.includes(qRaw) });
    }
  }

  return scored.sort((a, b) => b.score - a.score);
}
