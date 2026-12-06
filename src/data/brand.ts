export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  accentGold: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  distributorName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  wholesaleBadge: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'loriyana-beauty',
  persianName: 'لوریانا بیوتی',
  distributorName: 'پخش آرایشی جوان',
  latinName: 'LORIYANA',
  domainTitle: 'پخش و فروش عمده محصولات آرایشی و زیبایی',
  slogan: 'تأمین تخصصی و عمده زیبایی برای فروشگاه‌ها و فعالان صنعت آرایش',
  wholesaleBadge: 'فروش صرفاً عمده',
  description:
    'لوریانا بیوتی (پخش آرایشی جوان)، صاحب برند اختصاصی لوریانا، تأمین‌کننده و پخش‌کننده عمده انواع محصولات آرایشی، مراقبت پوست و زیبایی ویژه صاحبان فروشگاه‌های آرایشی و بهداشتی، آنلاین‌شاپ‌ها، عمده‌فروشان، توزیع‌کنندگان و نمایندگان فروش است. فروش محصولات در این مجموعه صرفاً به‌صورت عمده انجام می‌شود.',
  previewNotice:
    'فروش صرفاً به‌صورت عمده انجام می‌شود؛ محصولات، قیمت‌های عمده، موجودی انبار و مشخصات این نسخه صرفاً برای پیش‌نمایش هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/799782337_18084703058678380_8217406049938706141_n_fdf5e992.jpg`,
  palette: {
    primary: '#825e18',
    primaryHover: '#694b12',
    primarySoft: 'rgba(130, 94, 24, 0.11)',
    secondary: '#5e2b48',
    accentGold: '#d4b062',
    background: '#faf7f4',
    surface: '#ffffff',
    surfaceAlt: '#f3ece6',
    text: '#21151c',
    muted: '#6b5b64',
    border: '#e7ddd6',
    dark: '#24171f',
    darkElevated: '#33212c',
  },
  searchKeywords: [
    'کرم‌پودر عمده',
    'رژلب مات لوریانا',
    'پالت سایه',
    'سرم ویتامین C',
    'لاک ژل عمده',
    'ست براش آرایشی',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-accent-gold', palette.accentGold);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
