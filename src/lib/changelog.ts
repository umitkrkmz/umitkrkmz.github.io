import type { Locale } from '../data/site';

export interface ChangelogRelease {
  id: string;
  heading: string;
  version: string;
  date: string;
  monthKey: string;
  monthLabel: string;
  summary: string;
  bodyHtml: string;
  isLatest: boolean;
}

export interface ChangelogMonthGroup {
  id: string;
  monthKey: string;
  monthLabel: string;
  releases: ChangelogRelease[];
}

const TR_MONTHS = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
];

const EN_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;|&apos;/g, "'")
    .replace(/&#x2019;|&rsquo;/g, '’')
    .replace(/&#x2014;|&mdash;/g, '—')
    .replace(/&#x2013;|&ndash;/g, '–')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, code) => String.fromCharCode(Number(code)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

function stripTags(html: string): string {
  return decodeHtmlEntities(
    html
      .replace(/<\/?(?:em|strong|code|b|i|span|a)\b[^>]*>/gi, '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .replace(/\(\s+/g, '(')
      .replace(/\s+\)/g, ')')
      .replace(/\s+([.,:;!?])/g, '$1')
      .trim()
  );
}

function formatMonthLabel(date: string, locale: Locale): { monthKey: string; monthLabel: string } {
  const match = date.match(/^(\d{4})-(\d{2})/);
  if (!match) {
    return {
      monthKey: 'other',
      monthLabel: locale === 'tr' ? 'Diğer Sürümler' : 'Other Releases',
    };
  }
  const year = match[1];
  const monthIdx = Number(match[2]) - 1;
  const names = locale === 'tr' ? TR_MONTHS : EN_MONTHS;
  const monthName = names[monthIdx] ?? match[2];
  return {
    monthKey: `${year}-${match[2]}`,
    monthLabel: `${monthName} ${year}`,
  };
}

function cleanTopicLabel(raw: string): string {
  return raw
    .replace(/[:.\s]+$/, '')
    .replace(/\s*\((?:ücretsiz|free)\)\s*$/i, '')
    .trim();
}

function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  const sliced = text.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  return `${(lastSpace > maxLen * 0.6 ? sliced.slice(0, lastSpace) : sliced).replace(/[,·:\s]+$/, '')}…`;
}

function extractReleaseSummary(bodyHtml: string): string {
  // 1. If the section starts with an introductory paragraph, use that crisp sentence
  const leadParagraph = bodyHtml.match(/^\s*<p[^>]*>([\s\S]*?)<\/p>/i);
  if (leadParagraph) {
    const text = stripTags(leadParagraph[1]);
    if (text.length >= 12) {
      return truncateText(text, 150);
    }
  }

  // 2. Otherwise collect leading bold bullet titles (<li><strong>...</strong>)
  const topics: string[] = [];
  const boldBulletRegex = /<li[^>]*>\s*(?:<p[^>]*>\s*)?<strong[^>]*>([\s\S]*?)<\/strong>/gi;
  let match: RegExpExecArray | null;
  while ((match = boldBulletRegex.exec(bodyHtml)) !== null && topics.length < 4) {
    const cleaned = cleanTopicLabel(stripTags(match[1]));
    if (cleaned && !topics.includes(cleaned)) {
      topics.push(cleaned);
    }
  }

  if (topics.length > 0) {
    const joined = topics.slice(0, 3).join(' · ');
    return truncateText(joined, 155);
  }

  // 3. Fallback to first <h3> headings or first <li> sentence
  const h3Topics: string[] = [];
  const h3Regex = /<h3[^>]*>([\s\S]*?)<\/h3>/gi;
  while ((match = h3Regex.exec(bodyHtml)) !== null && h3Topics.length < 3) {
    const cleaned = cleanTopicLabel(stripTags(match[1]));
    if (cleaned) h3Topics.push(cleaned);
  }
  if (h3Topics.length > 0) {
    return truncateText(h3Topics.join(' · '), 145);
  }

  const firstLi = bodyHtml.match(/<li[^>]*>([\s\S]*?)<\/li>/i);
  return firstLi ? truncateText(stripTags(firstLi[1]), 145) : '';
}

export function parseChangelogGroups(
  renderedHtml: string | undefined,
  locale: Locale
): ChangelogMonthGroup[] {
  if (!renderedHtml) return [];

  const h2Regex = /<h2\b([^>]*)>([\s\S]*?)<\/h2>/gi;
  const matches: { index: number; end: number; attrs: string; innerHtml: string }[] = [];
  let m: RegExpExecArray | null;

  while ((m = h2Regex.exec(renderedHtml)) !== null) {
    matches.push({
      index: m.index,
      end: m.index + m[0].length,
      attrs: m[1],
      innerHtml: m[2],
    });
  }

  if (matches.length === 0) return [];

  const releases: ChangelogRelease[] = matches.map((entry, idx) => {
    const nextStart = idx + 1 < matches.length ? matches[idx + 1].index : renderedHtml.length;
    const bodyHtml = renderedHtml.slice(entry.end, nextStart).trim();
    const idMatch = entry.attrs.match(/\bid="([^"]+)"/i);
    const heading = stripTags(entry.innerHtml);

    const parts = heading.split(/\s+[—–-]\s+/);
    const version = parts[0]?.trim() || heading;
    const date = parts[1]?.trim() || '';
    const { monthKey, monthLabel } = formatMonthLabel(date, locale);

    return {
      id: idMatch?.[1] || `release-${idx + 1}`,
      heading,
      version,
      date,
      monthKey,
      monthLabel,
      summary: extractReleaseSummary(bodyHtml),
      bodyHtml,
      isLatest: idx === 0,
    };
  });

  const groups: ChangelogMonthGroup[] = [];
  for (const rel of releases) {
    let group = groups.find((g) => g.monthKey === rel.monthKey);
    if (!group) {
      group = {
        id: `month-${rel.monthKey}`,
        monthKey: rel.monthKey,
        monthLabel: rel.monthLabel,
        releases: [],
      };
      groups.push(group);
    }
    group.releases.push(rel);
  }

  return groups;
}
