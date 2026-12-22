import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { getLocalizedProduct, UI_TEXT } from '../i18n';
import { Currency, Language, Product } from '../types';
import { formatPrice } from '../utils/currency';
import ProductImage from './ProductImage';

interface HeroProps {
  lang: Language;
  currency: Currency;
  featuredProduct: Product;
  onQuickView: (product: Product) => void;
}

export default function Hero({ lang, currency, featuredProduct, onQuickView }: HeroProps) {
  const t = UI_TEXT[lang].hero;
  const localized = getLocalizedProduct(featuredProduct, lang);
  const isRtl = lang === 'ar';

  return (
    <section
      id="top"
      className="relative bg-[#0A0A0B] border-b border-zinc-800/80 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left/Start Editorial Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-6">
              <div className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-zinc-400">
                <span className="text-[#E11D48] font-semibold">{t.kicker}</span>
                <span aria-hidden="true">·</span>
                <span>{t.season}</span>
              </div>

              <h1
                className={`font-display font-extrabold text-[#F4F4F5] ${
                  isRtl
                    ? 'text-[clamp(2.65rem,5vw,4.25rem)] leading-[1.12]'
                    : 'text-[clamp(3.25rem,6vw,5.25rem)] leading-[0.94] tracking-[-0.015em]'
                } [text-wrap:balance]`}
              >
                {t.title}
              </h1>

              <p className="text-[15px] sm:text-base text-zinc-400 leading-relaxed max-w-md tracking-[0.01em]">
                {t.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onQuickView(featuredProduct)}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 min-h-[44px] bg-[#F4F4F5] text-[#0A0A0B] text-sm font-semibold hover:bg-white transition-all duration-150 active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
                >
                  <span>
                    {t.shopFeatured} {localized.name}
                  </span>
                  {isRtl ? (
                    <ArrowUpLeft className="w-4 h-4 stroke-[2]" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                  )}
                </button>

                <a
                  href="#catalog"
                  className="inline-flex items-center gap-2 px-5 py-3.5 min-h-[44px] text-sm font-medium text-zinc-300 hover:text-white border border-zinc-800 hover:border-zinc-600 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
                >
                  <span>{t.explore}</span>
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 stroke-[1.75]" />
                  ) : (
                    <ArrowRight className="w-4 h-4 stroke-[1.75]" />
                  )}
                </a>
              </div>
            </div>

            {/* Quiet Featured Spec Strip anchored to bottom of column */}
            <div className="pt-6 border-t border-zinc-800/80 flex items-end justify-between gap-6">
              <div>
                <p className="text-xs text-zinc-500 mb-1">
                  <span className="font-mono">{featuredProduct.sku}</span> ·{' '}
                  {localized.categoryLabel}
                </p>
                <p className="text-base font-semibold text-[#F4F4F5]">
                  {localized.name}
                </p>
              </div>
              <div className="text-end">
                <p className="text-xs text-zinc-500 mb-1">
                  {localized.tag ?? t.inStock}
                </p>
                <p className="font-mono text-lg font-medium text-[#F4F4F5] tabular-nums">
                  {formatPrice(featuredProduct.price, currency, lang)}
                </p>
              </div>
            </div>
          </div>

          {/* Right/End Dramatic Studio Visual */}
          <div className="lg:col-span-7 relative group">
            <button
              type="button"
              onClick={() => onQuickView(featuredProduct)}
              aria-label={`${t.quickView} ${localized.name}`}
              className="block w-full h-full relative overflow-hidden bg-[#121215] border border-zinc-800/80 text-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              <div className="aspect-[16/10] lg:aspect-auto lg:h-full w-full min-h-[320px] sm:min-h-[420px] lg:min-h-[520px] overflow-hidden">
                <ProductImage
                  src={featuredProduct.image}
                  alt={featuredProduct.imageAlt}
                  loading="eager"
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>

              {/* Subtle bottom scrim for high-contrast quick-inspect cue */}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end justify-between p-5 sm:p-6 gap-4">
                <div className="text-xs sm:text-sm text-zinc-200 tracking-wide">
                  {t.materialCaption}
                </div>
                <span className="text-xs font-semibold text-white border-b border-[#E11D48] pb-0.5 whitespace-nowrap shrink-0">
                  {t.quickView}
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
