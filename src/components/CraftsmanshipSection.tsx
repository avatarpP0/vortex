import { UI_TEXT } from '../i18n';
import { Language } from '../types';

interface CraftsmanshipSectionProps {
  lang: Language;
}

export default function CraftsmanshipSection({ lang }: CraftsmanshipSectionProps) {
  const t = UI_TEXT[lang].craft;

  return (
    <section
      id="craftsmanship"
      className="bg-[#0F0F12] border-t border-b border-zinc-800/80 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-wide text-zinc-400 mb-2">
              {t.kicker}
            </p>
            <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F4F4F5] tracking-[-0.01em] leading-tight">
              {t.title}
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 pt-10 border-t border-zinc-800/80">
          {t.pillars.map((pillar) => (
            <div key={pillar.index} className="space-y-3">
              <div className="font-mono text-xs text-[#E11D48]">
                {pillar.index}
              </div>
              <h3 className="text-lg font-semibold text-[#F4F4F5]">
                {pillar.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
