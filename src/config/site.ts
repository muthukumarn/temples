/**
 * Site configuration driven by VITE_CATEGORY env variable.
 *
 * Deployment model (same codebase, 4 separate GitHub repos/deployments):
 *   temples.justharigs.com      → VITE_CATEGORY=all    (or unset)
 *   divyadesam.justharigs.com   → VITE_CATEGORY=divya-desam
 *   navagraha.justharigs.com    → VITE_CATEGORY=navagraha
 *   shivalayam.justharigs.com   → VITE_CATEGORY=shivalayam
 */

export type SiteCategory = 'all' | 'divya-desam' | 'navagraha' | 'shivalayam';

export interface SiteConfig {
  category: SiteCategory;
  name: string;
  nameShort: string;
  tagline: string;
  domain: string;
  heroTitle: string;
  heroSub: string;
  primaryColor: string;
  accentColor: string;
  badgeClass: string;
  metaDescription: string;
}

const configs: Record<SiteCategory, SiteConfig> = {
  all: {
    category: 'all',
    name: 'Mathirimangala',
    nameShort: 'Mathirimangala',
    tagline: 'Temple Tourism · Tamil Nadu',
    domain: 'temples.justharigs.com',
    heroTitle: 'Pilgrimage Tours from Mathirimangala',
    heroSub: 'Experience 60+ sacred temples of the Cauvery delta — Divya Desams, Navagrahas, and ancient Shivalayams, guided by those who have walked these paths for generations.',
    primaryColor: '#7C1E2E',
    accentColor: '#C49A3C',
    badgeClass: '',
    metaDescription: 'Guided pilgrimage tours to Divya Desams, Navagraha temples and Shivalayams in Tamil Nadu. Based in Mathirimangala near Mayiladuthurai.',
  },
  'divya-desam': {
    category: 'divya-desam',
    name: 'Divya Desam Tours',
    nameShort: 'Divya Desams',
    tagline: '36 Sacred Vishnu Temples · Chola Nadu',
    domain: 'divyadesam.justharigs.com',
    heroTitle: 'The 36 Divya Desam Pilgrimage',
    heroSub: 'Sacred Vishnu temples praised by the Azhwar saints in the Divya Prabandham. Three curated tours — 36, 24, or 12 temples — all based from Mathirimangala.',
    primaryColor: '#92400E',
    accentColor: '#D97706',
    badgeClass: 'badge-divya',
    metaDescription: 'Guided tours to the 36 Divya Desam temples in Tamil Nadu\'s Chola Nadu region. 3-day, 6-day and 7-day pilgrimage packages from Mathirimangala.',
  },
  navagraha: {
    category: 'navagraha',
    name: 'Navagraha Temples',
    nameShort: 'Navagraha',
    tagline: '9 Planetary Temples · Tamil Nadu',
    domain: 'navagraha.justharigs.com',
    heroTitle: 'The Navagraha Pilgrimage',
    heroSub: 'Nine ancient temples, each dedicated to one of the nine celestial bodies (Navagrahas). Completing this circuit is considered one of the most auspicious acts in Tamil tradition.',
    primaryColor: '#4C1D95',
    accentColor: '#7C3AED',
    badgeClass: 'badge-navagraha',
    metaDescription: 'Guided tour of all 9 Navagraha temples in Tamil Nadu near Kumbakonam and Mayiladuthurai. 3-day pilgrimage package from Mathirimangala.',
  },
  shivalayam: {
    category: 'shivalayam',
    name: 'Shivalayam Tours',
    nameShort: 'Shivalayams',
    tagline: '15 Ancient Shiva Temples · Mayiladuthurai',
    domain: 'shivalayam.justharigs.com',
    heroTitle: '15 Ancient Shivalayams',
    heroSub: 'The most significant Shiva temples in and around Mayiladuthurai — many over a thousand years old, sung by the great Nayanmars. A 3-day circuit from Mathirimangala.',
    primaryColor: '#831843',
    accentColor: '#BE185D',
    badgeClass: 'badge-shivalayam',
    metaDescription: 'Guided tour of 15 ancient Shivalayam temples near Mayiladuthurai, Tamil Nadu. 3-day pilgrimage package from Mathirimangala.',
  },
};

const raw = import.meta.env.VITE_CATEGORY as SiteCategory | undefined;
const key: SiteCategory = (raw && raw in configs) ? raw : 'all';
export const siteConfig: SiteConfig = configs[key];
