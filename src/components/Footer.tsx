import { FormEvent, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { CATEGORY_LABELS, UI_TEXT } from '../i18n';
import { FilterCategory, Language } from '../types';

interface FooterProps {
  lang: Language;
  onSelectCategory: (category: FilterCategory) => void;
}

export default function Footer({ lang, onSelectCategory }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const t = UI_TEXT[lang].footer;
  const isRtl = lang === 'ar';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#0A0A0B] py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-zinc-800/80">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="#top"
              className="inline-block font-display text-3xl font-extrabold tracking-[0.06em] text-[#F4F4F5]"
            >
              VORTEX
            </a>
            <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
              {t.tagline}
            </p>
          </div>

          {/* Shop Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-zinc-300 tracking-wide">
              {t.collectionTitle}
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {(['All', 'Shoes', 'Hoodies', 'Accessories'] as FilterCategory[]).map(
                (cat) => (
                  <li key={cat}>
                    <a
                      href="#catalog"
                      onClick={() => onSelectCategory(cat)}
                      className="hover:text-[#F4F4F5] transition-colors"
                    >
                      {cat === 'All'
                        ? t.allReleases
                        : CATEGORY_LABELS[lang][cat]}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Drop Dispatch Newsletter */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-zinc-300 tracking-wide">
              {t.earlyAccessTitle}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed">
              {t.earlyAccessBody}
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 text-sm text-[#F4F4F5] pt-2">
                <Check className="w-4 h-4 text-[#E11D48] stroke-[2.25]" />
                <span>{t.subscribedMessage}</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex pt-1">
                <label htmlFor="newsletter-email" className="sr-only">
                  {t.emailPlaceholder}
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="flex-1 min-w-0 bg-[#141417] border border-zinc-800 px-3.5 py-2.5 min-h-[42px] text-sm text-[#F4F4F5] placeholder:text-zinc-500 focus:outline-none focus:border-zinc-500"
                />
                <button
                  type="submit"
                  aria-label={t.earlyAccessTitle}
                  className="px-4 py-2.5 min-h-[42px] bg-[#F4F4F5] text-[#0A0A0B] hover:bg-white transition-colors inline-flex items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  {isRtl ? (
                    <ArrowLeft className="w-4 h-4 stroke-[2]" />
                  ) : (
                    <ArrowRight className="w-4 h-4 stroke-[2]" />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <p>{t.copyright(new Date().getFullYear())}</p>
            <span aria-hidden="true" className="hidden sm:inline text-zinc-700">
              ·
            </span>
            <p className="text-zinc-300 font-medium">{t.madeBy}</p>
          </div>
          <div className="flex items-center gap-5">
            <span>{t.shippingNote}</span>
            <span aria-hidden="true">·</span>
            <span>{t.returnsNote}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
