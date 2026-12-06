import type { CategoryId } from './categories';

import heroLoriyanaImg from '../assets/images/hero_loriyana_wholesale_1796543577496.jpg';
import foundationPackImg from '../assets/images/product_foundation_pack_1796543577330.jpg';
import lipstickDisplayImg from '../assets/images/product_lipstick_display_1796543577300.jpg';
import eyeshadowPaletteImg from '../assets/images/product_eyeshadow_palette_1796543577726.jpg';
import skincareSerumsImg from '../assets/images/product_skincare_serums_1796543579651.jpg';
import nailBrushesImg from '../assets/images/product_nail_brushes_1796543578670.jpg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-loriyana-wholesale',
    eyebrow: 'پخش آرایشی جوان · فروش صرفاً عمده',
    title: 'تأمین عمده محصولات آرایشی لوریانا',
    subtitle:
      'سبد کامل کرم‌پودر، استند رژلب، پالت سایه و سرم‌های پوستی برند اختصاصی لوریانا ویژه فروشگاه‌ها و فعالان صنعت زیبایی',
    ctaLabel: 'مشاهده کرم‌پودر عمده',
    targetProductId: 'loriyana-foundation-pack6',
    image: heroLoriyanaImg,
    gradientBg: 'from-[#24171f] via-[#3a2030] to-[#1e1219]',
  },
  {
    id: 'slide-lip-display',
    eyebrow: 'آماده چیدمان پیشخوان فروشگاه',
    title: 'استند ۱۲ عددی رژلب مخملی لوریانا',
    subtitle:
      'طیف رنگ‌های پرفروش رزوود، نود، تراکوتا و پلام در استند منظم برای فروشگاه‌های آرایشی و آنلاین‌شاپ‌ها',
    ctaLabel: 'بررسی استند رژلب',
    targetProductId: 'loriyana-lipstick-stand12',
    image: lipstickDisplayImg,
    gradientBg: 'from-[#24171f] via-[#4a2236] to-[#24171f]',
  },
  {
    id: 'slide-skincare-line',
    eyebrow: 'تأمین سبد مراقبت پوست',
    title: 'سرم‌های ویتامین C و آبرسان در پک عمده',
    subtitle:
      'بسته‌بندی ۶ و ۱۲ عددی ویژه عمده‌فروشان، نمایندگان فروش و مراکز زیبایی در سراسر کشور',
    ctaLabel: 'مشاهده لاین مراقبت پوست',
    targetCategory: 'skincare',
    image: skincareSerumsImg,
    gradientBg: 'from-[#24171f] via-[#3d2a18] to-[#24171f]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-face',
    tag: 'آرایش صورت',
    title: 'پک‌های کرم‌پودر و پنکیک',
    subtitle: 'شیدهای روشن تا گندمی',
    categoryId: 'face',
    image: foundationPackImg,
    surfaceGradient: 'from-[#24171f] via-[#38212e] to-[#523321]',
  },
  {
    id: 'quad-lips',
    tag: 'آرایش لب',
    title: 'استند رژلب و تینت',
    subtitle: 'پک‌های ۱۲ و ۲۴ عددی',
    categoryId: 'lips',
    image: lipstickDisplayImg,
    surfaceGradient: 'from-[#2b1723] via-[#4a2035] to-[#24171f]',
  },
  {
    id: 'quad-eyes',
    tag: 'آرایش چشم',
    title: 'پالت سایه و ریمل',
    subtitle: 'هارمونی برنز و پلام',
    categoryId: 'eyes',
    image: eyeshadowPaletteImg,
    surfaceGradient: 'from-[#24171f] via-[#34232d] to-[#4f391b]',
  },
  {
    id: 'quad-nails',
    tag: 'ناخن و براش',
    title: 'لاک ژل و ست براش',
    subtitle: 'کالکشن‌های سالنی عمده',
    categoryId: 'nails_tools',
    image: nailBrushesImg,
    surfaceGradient: 'from-[#21151c] via-[#3b2530] to-[#5e2b48]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'line-face', name: 'LORIYANA Face', subtitle: 'کرم‌پودر و پنکیک عمده' },
  { id: 'line-lips', name: 'LORIYANA Lips', subtitle: 'استند رژلب و تینت مخملی' },
  { id: 'line-eyes', name: 'LORIYANA Eyes', subtitle: 'پالت سایه، ریمل و خط چشم' },
  { id: 'line-skin', name: 'LORIYANA Skin', subtitle: 'سرم ویتامین C و میسلار' },
  { id: 'line-nail', name: 'LORIYANA Nail', subtitle: 'پک ۱۲ عددی لاک ژل' },
  { id: 'line-brush', name: 'LORIYANA Brush', subtitle: 'ست‌های براش شامپاینی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'ch-stores', name: 'فروشگاه‌های آرایشی', subtitle: 'تأمین قفسه و استند پیشخوان' },
  { id: 'ch-online', name: 'آنلاین‌شاپ‌های زیبایی', subtitle: 'ارسال پک‌های پرفروش جین' },
  { id: 'ch-dist', name: 'عمده‌فروشان استان‌ها', subtitle: 'خرید کارتنی و عمده منظم' },
  { id: 'ch-reps', name: 'نمایندگان فروش', subtitle: 'همکاری با برند اختصاصی لوریانا' },
  { id: 'ch-salons', name: 'سالن‌های تخصصی', subtitle: 'لاک ژل و براش‌های کاربردی' },
  { id: 'ch-javan', name: 'پخش آرایشی جوان', subtitle: 'شبکه تأمین عمده محصولات زیبایی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-eyes',
    title: 'پالت‌های سایه و آرایش چشم عمده',
    subtitle: 'بسته‌بندی ۶ و ۱۲ عددی با هارمونی‌های پرطرفدار',
    categoryId: 'eyes',
    image: eyeshadowPaletteImg,
  },
  {
    id: 'spot-skincare',
    title: 'لاین مراقبت پوست و سرم‌های لوریانا',
    subtitle: 'سرم‌های قطره‌چکانی و میسلارواتر در کارتن عمده',
    categoryId: 'skincare',
    image: skincareSerumsImg,
  },
];
