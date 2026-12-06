import type { CategoryId } from './categories';

import foundationPackImg from '../assets/images/product_foundation_pack_1796543577330.jpg';
import lipstickDisplayImg from '../assets/images/product_lipstick_display_1796543577300.jpg';
import eyeshadowPaletteImg from '../assets/images/product_eyeshadow_palette_1796543577726.jpg';
import skincareSerumsImg from '../assets/images/product_skincare_serums_1796543579651.jpg';
import nailBrushesImg from '../assets/images/product_nail_brushes_1796543578670.jpg';
import compactPowderSvg from '../assets/images/product_compact_powder.svg';
import lipTintPackSvg from '../assets/images/product_lip_tint_pack.svg';
import mascaraDuoSvg from '../assets/images/product_mascara_duo.svg';
import micellarTonerSvg from '../assets/images/product_micellar_toner.svg';
import brushSetSvg from '../assets/images/product_brush_set.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'loriyana-foundation-pack6',
    title: 'کرم‌پودر شیشه‌ای مخملی لوریانا — پک عمده ۶ عددی',
    englishModel: 'LORIYANA Velvet Matte Foundation · Pack of 6',
    brandName: 'LORIYANA',
    categoryId: 'face',
    categoryLabel: 'آرایش صورت',
    image: foundationPackImg,
    gallery: [foundationPackImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پرفروش عمده',
    bestSellerRank: 1,
    shortDescription:
      'کرم‌پودر بطری مات با پمپ طلایی در بسته‌بندی ۶ عددی ویژه فروشگاه‌ها و آنلاین‌شاپ‌های آرایشی.',
    fullDescription:
      'این محصول نمونه از سبد برند اختصاصی لوریانا برای نمایش نحوه ثبت سفارش عمده کرم‌پودر طراحی شده است. بسته‌بندی در سینی و کارتن ۶ عددی و ۱۲ عددی با تفکیک شیدهای پرکاربرد صورت ارائه می‌شود. مشخصات، قیمت و موجودی درج‌شده جنبه نمایشی دارند.',
    variants: [
      {
        id: 'found-ivory-6',
        label: 'شید N01 عاجی روشن · پک ۶ عددی',
        colorName: 'عاجی روشن (N01)',
        colorHex: '#ebd0bd',
        optionGroupLabel: 'شید و بسته عمده',
        optionValue: 'شید N01 · پک ۶ عددی',
        price: 2450000,
        originalPrice: 2780000,
        stock: 18,
        image: foundationPackImg,
      },
      {
        id: 'found-beige-6',
        label: 'شید N02 بژ طبیعی · پک ۶ عددی',
        colorName: 'بژ طبیعی (N02)',
        colorHex: '#d7b092',
        optionGroupLabel: 'شید و بسته عمده',
        optionValue: 'شید N02 · پک ۶ عددی',
        price: 2450000,
        originalPrice: 2780000,
        stock: 14,
        image: foundationPackImg,
      },
      {
        id: 'found-sand-12',
        label: 'شید W03 گندمی گرم · کارتن ۱۲ عددی',
        colorName: 'گندمی گرم (W03)',
        colorHex: '#bd8f6a',
        optionGroupLabel: 'شید و بسته عمده',
        optionValue: 'شید W03 · کارتن ۱۲ عددی',
        price: 4680000,
        stock: 0,
        image: foundationPackImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'کرم‌پودر مایع با جلوه نیمه‌مات (نمونه)' },
      { label: 'کد رنگ / تناژ', value: 'سری N01 روشن، N02 بژ طبیعی، W03 گندمی' },
      { label: 'حجم هر عدد', value: '۳۰ میلی‌لیتر · بطری شیشه‌ای پمپی' },
      { label: 'تعداد در بسته عمده', value: 'پک ۶ عددی یا کارتن ۱۲ عددی' },
      { label: 'کاربرد فروشگاهی', value: 'تأمین قفسه فروشگاه‌های آرایشی و آنلاین‌شاپ‌ها' },
    ],
    faqs: [
      {
        question: 'حداقل تعداد سفارش عمده این کرم‌پودر چقدر است؟',
        answer:
          'در این پیش‌نمایش، حداقل واحد انتخاب ۱ پک ۶ عددی از شید انتخابی است؛ قیمت و موجودی درج‌شده نمونه هستند.',
      },
      {
        question: 'آیا شیدهای پرکاربرد به‌صورت تفکیک‌شده قابل انتخاب هستند؟',
        answer:
          'بله، در بخش انتخاب تنوع می‌توانید کد رنگ و تعداد بسته (۶ یا ۱۲ عددی) را پیش از افزودن به سبد عمده مشخص کنید.',
      },
    ],
  },
  {
    id: 'loriyana-lipstick-stand12',
    title: 'استند فروشگاهی رژلب مات لوریانا — پک ۱۲ عددی',
    englishModel: 'LORIYANA Velvet Lip Display · 12 Pcs',
    brandName: 'LORIYANA',
    categoryId: 'lips',
    categoryLabel: 'آرایش لب',
    image: lipstickDisplayImg,
    gallery: [lipstickDisplayImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'استند ویترینی',
    bestSellerRank: 2,
    shortDescription:
      'استند آماده چیدمان فروشگاهی شامل ۱۲ عدد رژلب جامد و مایع مات با بدنه طلایی مات.',
    fullDescription:
      'استند ویترینی رژلب لوریانا برای نمایش منظم طیف رنگ‌های نود، رزوود، آجری و پلام روی پیشخوان فروشگاه‌های آرایشی طراحی شده است. تمام اطلاعات و قیمت‌های این محصول به‌صورت نمونه در پیش‌نمایش درج شده‌اند.',
    variants: [
      {
        id: 'lip-rose-12',
        label: 'سری رزوود و نود · استند ۱۲ عددی',
        colorName: 'رزوود و نود (سری A)',
        colorHex: '#a35660',
        optionGroupLabel: 'پکیج رنگ و بسته عمده',
        optionValue: 'سری A رزوود · استند ۱۲ عددی',
        price: 1980000,
        originalPrice: 2290000,
        stock: 22,
        image: lipstickDisplayImg,
      },
      {
        id: 'lip-berry-12',
        label: 'سری پلام و زرشکی · استند ۱۲ عددی',
        colorName: 'پلام و زرشکی (سری B)',
        colorHex: '#63223b',
        optionGroupLabel: 'پکیج رنگ و بسته عمده',
        optionValue: 'سری B پلام · استند ۱۲ عددی',
        price: 1980000,
        stock: 11,
        image: lipstickDisplayImg,
      },
      {
        id: 'lip-terra-24',
        label: 'سری ترکیبی گرم · کارتن ۲۴ عددی',
        colorName: 'تراکوتا و آجری (سری C)',
        colorHex: '#9c4333',
        optionGroupLabel: 'پکیج رنگ و بسته عمده',
        optionValue: 'سری C ترکیبی · کارتن ۲۴ عددی',
        price: 3790000,
        stock: 7,
        image: lipstickDisplayImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'رژلب جامد و مایع مخملی (نمونه)' },
      { label: 'کد رنگ / طیف', value: 'شامل ۶ تا ۱۲ کد رنگ نود، رز، تراکوتا و پلام' },
      { label: 'وزن / حجم هر عدد', value: '۴ گرم (جامد) / ۵.۵ میلی‌لیتر (مایع)' },
      { label: 'بسته‌بندی عمده', value: 'استند ۱۲ عددی آماده چیدمان یا کارتن ۲۴ عددی' },
    ],
    faqs: [
      {
        question: 'آیا استند مقوایی یا اکریلیک همراه بسته ۱۲ عددی ارسال می‌شود؟',
        answer:
          'در این پیش‌نمایش، ساختار پک ۱۲ عددی با استند پیشخوان تعریف شده است؛ جزئیات بسته‌بندی نمونه است.',
      },
    ],
  },
  {
    id: 'loriyana-eyeshadow-palette6',
    title: 'پالت سایه چشم برنز و پلام لوریانا — پک عمده ۶ عددی',
    englishModel: 'LORIYANA Bronze & Plum Palette · Pack of 6',
    brandName: 'LORIYANA',
    categoryId: 'eyes',
    categoryLabel: 'آرایش چشم و ابرو',
    image: eyeshadowPaletteImg,
    gallery: [eyeshadowPaletteImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'پالت سایه آینه‌دار با رنگ‌های مات و شاین شامپاینی، برنز و پلام در پک ۶ عددی فروشگاهی.',
    fullDescription:
      'پالت سایه لوریانا با بدنه مشکی و قاب طلایی، ترکیبی از رنگ‌های کاربردی روزانه و مجلسی را در خود جای داده و در بسته‌بندی ۶ و ۱۲ عددی ویژه عمده‌فروشان و آنلاین‌شاپ‌ها عرضه می‌شود.',
    variants: [
      {
        id: 'eye-bronze-6',
        label: 'هارمونی برنز و رزگلد · پک ۶ عددی',
        colorName: 'برنز و رزگلد',
        colorHex: '#9e6b4b',
        optionGroupLabel: 'هارمونی رنگ و بسته',
        optionValue: 'برنز شامپاینی · پک ۶ عددی',
        price: 2150000,
        originalPrice: 2450000,
        stock: 15,
        image: eyeshadowPaletteImg,
      },
      {
        id: 'eye-plum-12',
        label: 'هارمونی پلام و دودی · کارتن ۱۲ عددی',
        colorName: 'پلام و دودی',
        colorHex: '#5e2b48',
        optionGroupLabel: 'هارمونی رنگ و بسته',
        optionValue: 'پلام دودی · کارتن ۱۲ عددی',
        price: 4050000,
        stock: 6,
        image: eyeshadowPaletteImg,
      },
    ],
    specs: [
      { label: 'جلوه رنگ‌ها', value: 'مات مخملی و شاین متالیک (اطلاعات نمونه)' },
      { label: 'وزن خالص هر پالت', value: '۱۲ گرم · دارای آینه داخلی' },
      { label: 'واحد فروش عمده', value: 'پک ۶ عددی یا کارتن ۱۲ عددی' },
    ],
    faqs: [
      {
        question: 'آیا امکان سفارش تکی این پالت وجود دارد؟',
        answer:
          'خیر، فروش در لوریانا بیوتی (پخش آرایشی جوان) صرفاً به‌صورت عمده و در قالب پک‌های ۶ یا ۱۲ عددی انجام می‌شود.',
      },
    ],
  },
  {
    id: 'loriyana-serum-pack6',
    title: 'سرم ویتامین C و ترمیم‌کننده پوست لوریانا — پک ۶ عددی',
    englishModel: 'LORIYANA Luminous Skin Serum · Pack of 6',
    brandName: 'LORIYANA',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت پوست و سرم',
    image: skincareSerumsImg,
    gallery: [skincareSerumsImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'سرم قطره‌چکانی شیشه کهربایی و مات در بسته‌بندی عمده ۶ عددی ویژه فروشگاه‌های مراقبت پوست.',
    fullDescription:
      'مجموعه سرم‌های پوستی لوریانا در بطری‌های شیشه‌ای محافظ نور با قطره‌چکان طلایی، برای تأمین لاین مراقبت پوست در فروشگاه‌های آرایشی و بهداشتی و کلینیک‌های زیبایی ارائه شده است (مشخصات نمونه).',
    variants: [
      {
        id: 'ser-vitc-6',
        label: 'سرم ویتامین C روشن‌کننده · پک ۶ عددی',
        colorName: 'کهربایی (ویتامین C)',
        colorHex: '#925420',
        optionGroupLabel: 'نوع فرمول و بسته عمده',
        optionValue: '۳۰ میل · پک ۶ عددی',
        price: 1890000,
        originalPrice: 2150000,
        stock: 20,
        image: skincareSerumsImg,
      },
      {
        id: 'ser-hyal-12',
        label: 'سرم آبرسان هیالورونیک · کارتن ۱۲ عددی',
        colorName: 'شیری مات (آبرسان)',
        colorHex: '#d9cfc5',
        optionGroupLabel: 'نوع فرمول و بسته عمده',
        optionValue: '۳۰ میل · کارتن ۱۲ عددی',
        price: 3580000,
        stock: 9,
        image: skincareSerumsImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'سرم مراقبت پوست قطره‌چکانی (نمونه)' },
      { label: 'حجم هر بطری', value: '۳۰ میلی‌لیتر · شیشه محافظ نور' },
      { label: 'بسته‌بندی عمده', value: 'پک ۶ عددی یا کارتن ۱۲ عددی شرینک‌شده' },
    ],
    faqs: [
      {
        question: 'شرایط نگهداری سرم‌های شیشه‌ای در انبار فروشگاه چیست؟',
        answer:
          'نگهداری در دمای متعادل محیط و دور از تابش مستقیم آفتاب به حفظ پایداری رنگ و بافت کمک می‌کند.',
      },
    ],
  },
  {
    id: 'loriyana-gelpolish-pack12',
    title: 'پک عمده لاک ژل کلکسیونی لوریانا — سری ۱۲ عددی',
    englishModel: 'LORIYANA Gel Polish Collection · 12 Pcs',
    brandName: 'LORIYANA',
    categoryId: 'nails_tools',
    categoryLabel: 'لاک، ناخن و براش',
    image: nailBrushesImg,
    gallery: [nailBrushesImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'پک ۱۲ عددی لاک ژل در طیف‌های پرطرفدار نود، رز، پلام و بژ ویژه سالن‌ها و پخش ناخن.',
    fullDescription:
      'سری ۱۲ عددی لاک ژل لوریانا با درپوش رزگلد و بطری‌های شماره‌گذاری‌شده، مناسب تامین قفسه فروشگاه‌های لوازم ناخن و سالن‌های زیبایی است. کدهای رنگ و مشخصات برای نمایش ساختار عمده‌فروشی درج شده‌اند.',
    variants: [
      {
        id: 'gel-nude-12',
        label: 'کالکشن نود و رز · پک ۱۲ عددی',
        colorName: 'نود و رز (شماره ۰۱ تا ۱۲)',
        colorHex: '#cfa199',
        optionGroupLabel: 'کالکشن و بسته عمده',
        optionValue: '۱۵ میل · پک ۱۲ عددی',
        price: 1620000,
        originalPrice: 1860000,
        stock: 25,
        image: nailBrushesImg,
      },
      {
        id: 'gel-burgundy-12',
        label: 'کالکشن پلام و زرشکی · پک ۱۲ عددی',
        colorName: 'پلام و زرشکی (شماره ۱۳ تا ۲۴)',
        colorHex: '#591e2e',
        optionGroupLabel: 'کالکشن و بسته عمده',
        optionValue: '۱۵ میل · پک ۱۲ عددی',
        price: 1620000,
        stock: 14,
        image: nailBrushesImg,
      },
    ],
    specs: [
      { label: 'نوع محصول', value: 'لاک ژل ناخن (نیازمند دستگاه UV/LED — نمونه)' },
      { label: 'حجم هر بطری', value: '۱۵ میلی‌لیتر' },
      { label: 'جلوه نهایی', value: 'براق آینه‌ای' },
      { label: 'تعداد در پک', value: '۱۲ عدد کد رنگ مجزا در جعبه عمده' },
    ],
    faqs: [
      {
        question: 'آیا در هر پک ۱۲ عددی کدهای رنگ متفاوت قرار دارند؟',
        answer:
          'بله، هر کالکشن نمونه شامل ۱۲ شماره رنگ متوالی با برچسب شماره روی درپوش است.',
      },
    ],
  },
  {
    id: 'loriyana-compact-powder6',
    title: 'پنکیک مات آینه‌دار همراه پد مخملی لوریانا — پک ۶ عددی',
    englishModel: 'LORIYANA Silk Matte Compact · Pack of 6',
    brandName: 'LORIYANA',
    categoryId: 'face',
    categoryLabel: 'آرایش صورت',
    image: compactPowderSvg,
    gallery: [compactPowderSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'پنکیک فشرده با قاب آینه‌دار پلام و حاشیه طلایی در بسته‌بندی عمده ۶ عددی.',
    fullDescription:
      'پنکیک مات لوریانا با بافت نرم و پد مخملی همراه، گزینه‌ای پرگردش برای فروشگاه‌های آرایشی و پک‌های جهیزیه یا روتین روزانه است (اطلاعات نمایشی).',
    variants: [
      {
        id: 'pwd-light-6',
        label: 'شید C10 روشن · پک ۶ عددی',
        colorName: 'روشن (C10)',
        colorHex: '#ecd2be',
        optionGroupLabel: 'شید و بسته',
        optionValue: '۱۱ گرم · پک ۶ عددی',
        price: 1480000,
        originalPrice: 1700000,
        stock: 16,
        image: compactPowderSvg,
      },
      {
        id: 'pwd-medium-6',
        label: 'شید C20 طبیعی · پک ۶ عددی',
        colorName: 'طبیعی (C20)',
        colorHex: '#d7af8e',
        optionGroupLabel: 'شید و بسته',
        optionValue: '۱۱ گرم · پک ۶ عددی',
        price: 1480000,
        stock: 10,
        image: compactPowderSvg,
      },
    ],
    specs: [
      { label: 'وزن خالص هر عدد', value: '۱۱ گرم · همراه با پد و آینه' },
      { label: 'جلوه روی پوست', value: 'مات و یکدست' },
      { label: 'بسته‌بندی عمده', value: 'پک ۶ عددی با جعبه تکی' },
    ],
    faqs: [],
  },
  {
    id: 'loriyana-liptint-pack12',
    title: 'پک عمده تینت لب مخملی لوریانا — جین ۱۲ عددی',
    englishModel: 'LORIYANA Lip Tint Pack · 12 Pcs',
    brandName: 'LORIYANA',
    categoryId: 'lips',
    categoryLabel: 'آرایش لب',
    image: lipTintPackSvg,
    gallery: [lipTintPackSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'پک ۱۲ عددی تینت لب با رنگ‌های رز، توتی، مرجانی و نود مناسب آنلاین‌شاپ‌ها.',
    fullDescription:
      'پک ۱۲ عددی تینت لب لوریانا شامل ۴ رنگ پرفروش در سینی آماده عرضه است تا فروشندگان آرایشی با یک سفارش عمده تمام طیف‌های پرتقاضا را تأمین کنند (مدل نمونه).',
    variants: [
      {
        id: 'tint-mix-12',
        label: 'پک میکس ۴ رنگ · ۱۲ عددی',
        colorName: 'میکس رز، توتی، مرجانی، نود',
        colorHex: '#9d4e59',
        optionGroupLabel: 'بسته عمده',
        optionValue: '۱۲ عدد × ۶ میلی‌لیتر',
        price: 1180000,
        originalPrice: 1380000,
        stock: 30,
        image: lipTintPackSvg,
      },
    ],
    specs: [
      { label: 'حجم هر عدد', value: '۶ میلی‌لیتر' },
      { label: 'تعداد در پک عمده', value: '۱۲ عدد (۳ عدد از هر رنگ)' },
      { label: 'بافت', value: 'سبک و مخملی' },
    ],
    faqs: [],
  },
  {
    id: 'loriyana-mascara-liner6',
    title: 'ست ریمل حجم‌دهنده و خط چشم مویی لوریانا — پک ۶ عددی',
    englishModel: 'LORIYANA Lash & Liner Duo · Pack of 6',
    brandName: 'LORIYANA',
    categoryId: 'eyes',
    categoryLabel: 'آرایش چشم و ابرو',
    image: mascaraDuoSvg,
    gallery: [mascaraDuoSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'بسته ۶ عددی ریمل مشکی با برس مویی دقیق و خط چشم ضدلک با طراحی طلایی و پلام تیره.',
    fullDescription:
      'پک ۶ عددی ریمل و خط چشم لوریانا از اقلام پرگردش سبد پخش آرایشی جوان برای تأمین فروشگاه‌های سطح شهر و فروش آنلاین است.',
    variants: [
      {
        id: 'mascara-black-6',
        label: 'مشکی پررنگ · پک ۶ عددی',
        colorName: 'مشکی عمیق',
        colorHex: '#1f161b',
        optionGroupLabel: 'بسته عمده',
        optionValue: 'پک ۶ عددی جفتی',
        price: 1560000,
        stock: 19,
        image: mascaraDuoSvg,
      },
    ],
    specs: [
      { label: 'رنگ پیگمنت', value: 'مشکی مات عمیق' },
      { label: 'حجم ریمل / خط چشم', value: '۱۲ میلی‌لیتر ریمل + ۳ میلی‌لیتر خط چشم' },
      { label: 'واحد عمده', value: 'پک ۶ عددی' },
    ],
    faqs: [],
  },
  {
    id: 'loriyana-micellar-carton12',
    title: 'میسلارواتر و تونر ملایم لوریانا — کارتن ۱۲ عددی',
    englishModel: 'LORIYANA Micellar & Mist · Carton of 12',
    brandName: 'LORIYANA',
    categoryId: 'skincare',
    categoryLabel: 'مراقبت پوست و سرم',
    image: micellarTonerSvg,
    gallery: [micellarTonerSvg],
    hasVariants: false,
    bestSellerRank: 9,
    shortDescription:
      'کارتن ۱۲ عددی پاک‌کننده میسلارواتر ۲۵۰ میلی‌لیتری برای تأمین مداوم قفسه فروشگاه‌ها.',
    fullDescription:
      'میسلارواتر لوریانا در بسته‌بندی کارتن ۱۲ عددی ویژه عمده‌فروشان، توزیع‌کنندگان و فروشگاه‌های آرایشی و بهداشتی عرضه می‌شود (داده‌های نمونه).',
    variants: [
      {
        id: 'micellar-250-12',
        label: 'بطری ۲۵۰ میلی‌لیتر · کارتن ۱۲ عددی',
        colorName: 'شفاف ملایم',
        colorHex: '#e7ddd6',
        optionGroupLabel: 'حجم و کارتن',
        optionValue: '۱۲ عدد × ۲۵۰ میلی‌لیتر',
        price: 1740000,
        originalPrice: 1990000,
        stock: 24,
        image: micellarTonerSvg,
      },
    ],
    specs: [
      { label: 'حجم هر بطری', value: '۲۵۰ میلی‌لیتر' },
      { label: 'تعداد در کارتن', value: '۱۲ عدد با جداکننده مقوایی' },
      { label: 'کاربری', value: 'پاک‌کننده آرایش صورت و چشم' },
    ],
    faqs: [],
  },
  {
    id: 'loriyana-brush-set6',
    title: 'ست براش حرفه‌ای دسته شامپاینی لوریانا با استند — پک ۶ عددی',
    englishModel: 'LORIYANA Pro Brush Set · Pack of 6',
    brandName: 'LORIYANA',
    categoryId: 'nails_tools',
    categoryLabel: 'لاک، ناخن و براش',
    image: brushSetSvg,
    gallery: [brushSetSvg],
    hasVariants: true,
    shortDescription:
      'ست براش آرایشی الیاف نرم با فرول طلایی و محفظه استوانه‌ای در بسته ۶ عددی.',
    fullDescription:
      'این ست براش برای میکاپ صورت و چشم طراحی شده و با استند استوانه‌ای شیک در بسته‌های ۶ ست عمده برای فروشگاه‌ها و سالن‌های زیبایی آماده ارسال است.',
    variants: [
      {
        id: 'brush-champagne-6',
        label: 'شامپاینی و پلام · پک ۶ ست',
        colorName: 'شامپاینی طلایی',
        colorHex: '#d4b062',
        optionGroupLabel: 'تعداد در ست و بسته',
        optionValue: 'ست ۱۰ تایی · پک ۶ ست',
        price: 2640000,
        stock: 12,
        image: brushSetSvg,
      },
      {
        id: 'brush-plum-6',
        label: 'پلام تیره · پک ۶ ست',
        colorName: 'پلام تیره',
        colorHex: '#33212c',
        optionGroupLabel: 'تعداد در ست و بسته',
        optionValue: 'ست ۱۲ تایی · پک ۶ ست',
        price: 2980000,
        stock: 5,
        image: brushSetSvg,
      },
    ],
    specs: [
      { label: 'تعداد براش در هر ست', value: '۱۰ یا ۱۲ قلم تخصصی صورت و چشم' },
      { label: 'نوع الیاف', value: 'الیاف مصنوعی متراکم و نرم' },
      { label: 'بسته‌بندی عمده', value: 'پک ۶ ست همراه با باکس استوانه‌ای' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
