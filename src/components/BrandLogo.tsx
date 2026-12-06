import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Official LORIYANA BEAUTY Logo — original aspect ratio, form, and colors preserved */}
      <span
        className={`inline-flex items-center justify-center rounded-xl overflow-hidden shrink-0 bg-[#24171f] border border-[#d4b062]/30 ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        }`}
      >
        <img
          src={BRAND.logoUrl}
          alt={`${BRAND.persianName} — ${BRAND.latinName}`}
          className="w-full h-full object-contain"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm' : 'text-base lg:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            className={`text-[11px] font-medium mt-1 whitespace-nowrap ${
              isLightText ? 'text-[#e2c27a]' : 'text-[var(--brand-primary)]'
            }`}
          >
            {BRAND.distributorName}
          </span>
        )}
      </span>
    </span>
  );
}
