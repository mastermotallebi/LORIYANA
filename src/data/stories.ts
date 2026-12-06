import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'sparkles'
  | 'palette'
  | 'droplets'
  | 'brush'
  | 'heart'
  | 'package'
  | 'gem'
  | 'layers';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-foundation',
    title: 'کرم‌پودر عمده',
    icon: 'droplets',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کرم‌پودر مخملی لوریانا در پک ۶ عددی',
        caption: 'عرضه عمده در شیدهای عاجی روشن، بژ طبیعی و گندمی ویژه فروشگاه‌های آرایشی.',
        accentLabel: 'برند اختصاصی لوریانا',
        targetProductId: 'loriyana-foundation-pack6',
        gradientClass: 'from-[#24171f] via-[#4a2638] to-[#24171f]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب شید و واحد بسته‌بندی عمده',
        caption: 'بررسی مشخصات نمونه و انتخاب پک ۶ عددی یا کارتن ۱۲ عددی در صفحه کالا.',
        accentLabel: 'تأمین فروشگاهی',
        targetProductId: 'loriyana-foundation-pack6',
        gradientClass: 'from-[#24171f] via-[#4a3518] to-[#24171f]',
      },
    ],
  },
  {
    id: 'story-lipstick',
    title: 'استند رژلب',
    icon: 'heart',
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'استند پیشخوان ۱۲ عددی رژلب مات',
        caption: 'آماده چیدمان در ویترین فروشگاه با طیف‌های رزوود، نود و پلام.',
        accentLabel: 'آرایش لب عمده',
        targetProductId: 'loriyana-lipstick-stand12',
        gradientClass: 'from-[#2a1622] via-[#5e2b48] to-[#24171f]',
      },
    ],
  },
  {
    id: 'story-eyeshadow',
    title: 'پالت سایه',
    icon: 'palette',
    slides: [
      {
        id: 'st-3-1',
        headline: 'پالت سایه برنز و پلام در پک ۶ عددی',
        caption: 'رنگ‌بندی مات و شاین شامپاینی مناسب سبد فروش آنلاین‌شاپ‌ها و مغازه‌ها.',
        accentLabel: 'آرایش چشم',
        targetProductId: 'loriyana-eyeshadow-palette6',
        gradientClass: 'from-[#24171f] via-[#3c2733] to-[#4f391b]',
      },
    ],
  },
  {
    id: 'story-serum',
    title: 'سرم پوستی',
    icon: 'sparkles',
    badge: 'عمده',
    slides: [
      {
        id: 'st-4-1',
        headline: 'سرم ویتامین C و هیالورونیک لوریانا',
        caption: 'بطری‌های شیشه‌ای محافظ نور در پک ۶ عددی و کارتن ۱۲ عددی.',
        accentLabel: 'مراقبت پوست',
        targetProductId: 'loriyana-serum-pack6',
        gradientClass: 'from-[#24171f] via-[#4d3419] to-[#24171f]',
      },
    ],
  },
  {
    id: 'story-gelpolish',
    title: 'لاک ژل ۱۲ تایی',
    icon: 'gem',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کالکشن لاک ژل در پک ۱۲ عددی',
        caption: 'شماره‌بندی منظم روی درپوش رزگلد ویژه سالن‌ها و فروشگاه‌های لوازم ناخن.',
        accentLabel: 'کالکشن ناخن',
        targetProductId: 'loriyana-gelpolish-pack12',
        gradientClass: 'from-[#24171f] via-[#51253a] to-[#24171f]',
      },
    ],
  },
  {
    id: 'story-brushes',
    title: 'ست براش',
    icon: 'brush',
    slides: [
      {
        id: 'st-6-1',
        headline: 'ست براش شامپاینی با استند استوانه‌ای',
        caption: 'عرضه عمده در پک ۶ ست با الیاف نرم و فرول طلایی.',
        accentLabel: 'ابزار آرایشی',
        targetProductId: 'loriyana-brush-set6',
        gradientClass: 'from-[#24171f] via-[#402e1a] to-[#24171f]',
      },
    ],
  },
  {
    id: 'story-compact',
    title: 'پنکیک مات',
    icon: 'layers',
    slides: [
      {
        id: 'st-7-1',
        headline: 'پنکیک آینه‌دار لوریانا با پد مخملی',
        caption: 'قاب پلام و حاشیه طلایی در پک ۶ عددی ویژه قفسه فروشگاه.',
        accentLabel: 'آرایش صورت',
        targetProductId: 'loriyana-compact-powder6',
        gradientClass: 'from-[#24171f] via-[#3a2230] to-[#24171f]',
      },
    ],
  },
  {
    id: 'story-micellar',
    title: 'میسلار کارتن ۱۲',
    icon: 'package',
    slides: [
      {
        id: 'st-8-1',
        headline: 'پاک‌کننده میسلارواتر در کارتن ۱۲ عددی',
        caption: 'تأمین عمده با بسته‌بندی ایمن و جداکننده کارتن برای پخش استانی.',
        accentLabel: 'پخش عمده',
        targetProductId: 'loriyana-micellar-carton12',
        gradientClass: 'from-[#24171f] via-[#482a3b] to-[#24171f]',
      },
    ],
  },
];
