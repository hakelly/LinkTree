import { BentoItem } from '@/types/bento';

export const DISPLAY_HANDLE = 'your.handle';
export const SOCIAL_LINK_IDS = [
  'social-linkedin',
  'social-threads',
  'social-instagram',
  'social-blog',
] as const;

export const FIXED_SOCIAL_LINKS = [
  { id: 'social-linkedin', href: 'https://linkedin.com/in/your-name', title: 'LinkedIn', iconSrc: '/social/linkedin.svg' },
  { id: 'social-threads', href: 'https://www.threads.net/@your.handle', title: 'Threads', iconSrc: '/social/threads.svg' },
  { id: 'social-instagram', href: 'https://www.instagram.com/your.handle/', title: 'Instagram', iconSrc: '/social/instagram.svg' },
  { id: 'social-blog', href: 'https://your-blog.com', title: 'Blog', iconSrc: '/social/blog.svg' },
] as const;

export type LinkGroupId = string;

export interface LinkGroupSection { id: LinkGroupId; title: string; items: BentoItem[]; }
export interface SocialLinkItem { id: string; href?: string; title: string; iconSrc: string; }
export interface CategoryOption { value: string; label: string; }

export const DEFAULT_CATEGORY_OPTIONS: CategoryOption[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'projects', label: 'Projects' },
  { value: 'social', label: 'Social & Community' },
  { value: 'resources', label: 'Resources' },
];

export const UNCATEGORIZED_VALUE = '__uncategorized__';
let _customCategories: CategoryOption[] | null = null;
export function setCategories(categories: CategoryOption[]) { _customCategories = categories; }
export function getCategories(): CategoryOption[] { return _customCategories ?? DEFAULT_CATEGORY_OPTIONS; }
export function getCategoryOptionsWithUncategorized(): CategoryOption[] {
  return [{ value: UNCATEGORIZED_VALUE, label: 'Top (No Category)' }, ...getCategories()];
}
/** @deprecated Use getCategories() instead */
export const CATEGORY_OPTIONS = DEFAULT_CATEGORY_OPTIONS;
export const FEATURED_LINK_ID = '';

function getGroupTitles(): Record<string, string> {
  const t: Record<string, string> = {};
  for (const c of getCategories()) t[c.value] = c.label;
  return t;
}
function getGroupOrder(): string[] { return getCategories().map((c) => c.value); }
const ITEM_GROUPS: Record<string, LinkGroupId> = {};

function isLinkGroupId(value: string): boolean { return getCategories().some((o) => o.value === value); }
export function getSocialLinks(): SocialLinkItem[] { return FIXED_SOCIAL_LINKS.map((i) => ({ ...i })); }
export function getFeaturedLink(items: BentoItem[]): BentoItem | undefined {
  if (!FEATURED_LINK_ID) return undefined;
  return items.find((i) => i.id === FEATURED_LINK_ID);
}
export function getFixedSocialLink(id: string): SocialLinkItem | undefined { return FIXED_SOCIAL_LINKS.find((i) => i.id === id); }

export function getLinkGroupId(item: BentoItem): LinkGroupId {
  if (FEATURED_LINK_ID && item.id === FEATURED_LINK_ID) return UNCATEGORIZED_VALUE;
  if (typeof item.category === 'string' && isLinkGroupId(item.category)) return item.category;
  const preset = ITEM_GROUPS[item.id];
  if (preset) return preset;
  return getCategories()[0]?.value ?? 'featured';
}

export function getLinkGroupLabel(item: BentoItem): string { return getGroupTitles()[getLinkGroupId(item)] ?? 'Other'; }
export function getItemDisplayTitle(item: BentoItem): string {
  if (item.title.trim()) return item.title.trim();
  if (!item.href) return 'Untitled';
  try { return new URL(item.href).hostname.replace(/^www\./, ''); } catch { return 'Untitled'; }
}

export function groupBentoItems(items: BentoItem[]): LinkGroupSection[] {
  const groupOrder = getGroupOrder();
  const groupTitles = getGroupTitles();
  const grouped = new Map<string, BentoItem[]>();
  for (const gid of groupOrder) grouped.set(gid, []);
  const uncategorized: BentoItem[] = [];

  for (const item of items) {
    if (SOCIAL_LINK_IDS.includes(item.id as typeof SOCIAL_LINK_IDS[number])) continue;
    if (item.category === UNCATEGORIZED_VALUE) { uncategorized.push(item); continue; }
    const gid = getLinkGroupId(item);
    if (!grouped.has(gid)) grouped.set(gid, []);
    grouped.get(gid)?.push(item);
  }

  const sections: LinkGroupSection[] = [];
  if (uncategorized.length > 0) sections.push({ id: UNCATEGORIZED_VALUE, title: '', items: uncategorized });
  for (const gid of groupOrder) {
    const items = grouped.get(gid) ?? [];
    if (items.length > 0) sections.push({ id: gid, title: groupTitles[gid] ?? gid, items });
  }
  return sections;
}
