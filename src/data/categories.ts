export type CategoryId =
  | 'all'
  | 'face'
  | 'lips'
  | 'eyes'
  | 'skincare'
  | 'nails_tools';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات عمده',
    shortTitle: 'همه',
    description: 'نمایش تمام اقلام عمده برند اختصاصی لوریانا و سبد پخش آرایشی جوان',
  },
  {
    id: 'face',
    title: 'آرایش صورت',
    shortTitle: 'صورت',
    description: 'پک‌های عمده کرم‌پودر، پنکیک و پرایمر مناسب فروشگاه‌های آرایشی',
  },
  {
    id: 'lips',
    title: 'آرایش لب',
    shortTitle: 'لب',
    description: 'استندهای فروشگاهی رژلب مات، تینت و بالم لب در پک‌های عمده',
  },
  {
    id: 'eyes',
    title: 'آرایش چشم و ابرو',
    shortTitle: 'چشم',
    description: 'پالت سایه، ریمل و خط چشم در بسته‌بندی کارتن و پک فروشگاهی',
  },
  {
    id: 'skincare',
    title: 'مراقبت پوست و سرم',
    shortTitle: 'پوست',
    description: 'سرم‌های پوستی، آبرسان و میسلارواتر در بسته‌های تأمین عمده',
  },
  {
    id: 'nails_tools',
    title: 'لاک، ناخن و براش',
    shortTitle: 'ناخن و ابزار',
    description: 'پک‌های عمده لاک ژل کلکسیونی و ست‌های براش آرایشی سالنی و فروشگاهی',
  },
];
