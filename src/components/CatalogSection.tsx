import { useMemo } from 'react';
import { ArrowUpDown, Eye, Heart, Plus, Search, X } from 'lucide-react';
import { CATEGORY_LABELS, getLocalizedProduct, UI_TEXT } from '../i18n';
import {
  Currency,
  FilterCategory,
  Language,
  Product,
  SortOption,
} from '../types';
import { formatPrice } from '../utils/currency';
import ProductImage from './ProductImage';

interface CatalogSectionProps {
  lang: Language;
  currency: Currency;
  products: Product[];
  activeCategory: FilterCategory;
  sortBy: SortOption;
  searchQuery: string;
  wishlist: string[];
  onCategoryChange: (category: FilterCategory) => void;
  onSortChange: (sort: SortOption) => void;
  onSearchChange: (query: string) => void;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const FILTER_TABS: FilterCategory[] = [
  'All',
  'Shoes',
  'Hoodies',
  'Accessories',
  'Saved',
];

export default function CatalogSection({
  lang,
  currency,
  products,
  activeCategory,
  sortBy,
  searchQuery,
  wishlist,
  onCategoryChange,
  onSortChange,
  onSearchChange,
  onToggleWishlist,
  onQuickView,
  onQuickAdd,
}: CatalogSectionProps) {
  const t = UI_TEXT[lang].catalog;

  const categoryCounts = useMemo(() => {
    const counts: Record<FilterCategory, number> = {
      All: products.length,
      Shoes: 0,
      Hoodies: 0,
      Accessories: 0,
      Saved: wishlist.length,
    };
    for (const p of products) {
      counts[p.category] += 1;
    }
    return counts;
  }, [products, wishlist.length]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const base = products.filter((p) => {
      if (activeCategory === 'Saved' && !wishlist.includes(p.id)) {
        return false;
      }
      if (
        activeCategory !== 'All' &&
        activeCategory !== 'Saved' &&
        p.category !== activeCategory
      ) {
        return false;
      }
      if (!q) return true;

      const localizedAr = getLocalizedProduct(p, 'ar');
      const haystack = [
        p.name,
        p.sku,
        p.category,
        p.subcategory,
        p.description,
        localizedAr.name,
        localizedAr.categoryLabel,
        localizedAr.subcategory,
        localizedAr.description,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });

    if (sortBy === 'price-asc') {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [products, activeCategory, sortBy, searchQuery, wishlist]);

  const handleResetFilters = () => {
    onCategoryChange('All');
    onSearchChange('');
    onSortChange('featured');
  };

  return (
    <section
      id="catalog"
      className="bg-[#0A0A0B] py-16 sm:py-24 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-zinc-800/80">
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

        {/* Filter, Search & Sort Controls Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10">
          <div
            role="tablist"
            aria-label={t.title}
            className="flex flex-wrap items-center gap-1 p-1 bg-[#141417] border border-zinc-800/80"
          >
            {FILTER_TABS.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`inline-flex items-center px-3.5 sm:px-4 py-2 min-h-[38px] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                    isSelected
                      ? 'bg-[#F4F4F5] text-[#0A0A0B]'
                      : 'text-zinc-400 hover:text-[#F4F4F5]'
                  }`}
                >
                  {category === 'Saved' && (
                    <Heart
                      className={`w-3.5 h-3.5 me-1.5 ${
                        isSelected
                          ? 'fill-[#E11D48] text-[#E11D48]'
                          : wishlist.length > 0
                            ? 'fill-[#E11D48]/80 text-[#E11D48]/80'
                            : 'stroke-[1.75]'
                      }`}
                    />
                  )}
                  <span>{CATEGORY_LABELS[lang][category]}</span>
                  <span
                    className={`ms-1.5 font-mono tabular-nums text-[11px] ${
                      isSelected ? 'text-zinc-600' : 'text-zinc-500'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="relative flex-1 sm:w-56">
              <Search className="pointer-events-none w-3.5 h-3.5 text-zinc-500 absolute top-1/2 -translate-y-1/2 start-3.5" />
              <label htmlFor="catalog-search" className="sr-only">
                {t.searchPlaceholder}
              </label>
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full bg-[#141417] border border-zinc-800 text-[#F4F4F5] placeholder:text-zinc-500 text-xs font-medium ps-9 pe-8 py-2.5 min-h-[40px] focus:outline-none focus:border-zinc-500 focus-visible:ring-2 focus-visible:ring-[#E11D48]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label={t.clearSearch}
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-zinc-500 hover:text-[#F4F4F5] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <label
                htmlFor="catalog-sort"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 whitespace-nowrap shrink-0"
              >
                <ArrowUpDown className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>{t.sort}</span>
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="bg-[#141417] border border-zinc-800 text-[#F4F4F5] text-xs font-medium px-3.5 py-2.5 min-h-[40px] focus:outline-none focus:border-zinc-500 focus-visible:ring-2 focus-visible:ring-[#E11D48] cursor-pointer"
              >
                <option value="featured">{t.sortFeatured}</option>
                <option value="price-asc">{t.sortPriceAsc}</option>
                <option value="price-desc">{t.sortPriceDesc}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 px-6 border border-zinc-800/80 bg-[#0F0F12] text-center flex flex-col items-center">
            <p className="text-lg font-semibold text-[#F4F4F5] mb-2">
              {activeCategory === 'Saved' && !searchQuery
                ? t.emptySavedTitle
                : t.emptySearchTitle}
            </p>
            <p className="text-sm text-zinc-400 max-w-md mb-6">
              {activeCategory === 'Saved' && !searchQuery
                ? t.emptySavedBody
                : t.emptySearchBody}
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-5 py-2.5 min-h-[42px] bg-[#F4F4F5] text-[#0A0A0B] text-xs font-semibold hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          /* Product Grid */
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${
              filteredProducts.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-3'
            } gap-x-7 gap-y-12`}
          >
            {filteredProducts.map((product) => {
              const localized = getLocalizedProduct(product, lang);
              const isSaved = wishlist.includes(product.id);
              return (
                <article
                  key={product.id}
                  className="group flex flex-col bg-[#0A0A0B] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  {/* Uniform 4:3 Product Image Container */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141417] border border-zinc-800/80 mb-4">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      aria-label={`${t.quickView} ${localized.name}`}
                      className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                    >
                      <ProductImage
                        src={product.image}
                        alt={product.imageAlt}
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </button>

                    {localized.tag && (
                      <span className="pointer-events-none absolute top-3.5 start-3.5 text-[11px] font-semibold tracking-wide text-[#F4F4F5] bg-[#0A0A0B]/75 backdrop-blur-sm px-2.5 py-1 border border-zinc-700/70">
                        {localized.tag}
                      </span>
                    )}

                    {/* Wishlist Toggle Button */}
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      aria-label={isSaved ? t.unsaveItem : t.saveItem}
                      aria-pressed={isSaved}
                      className={`absolute top-3.5 end-3.5 w-9 h-9 flex items-center justify-center backdrop-blur-sm border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                        isSaved
                          ? 'bg-[#0A0A0B]/90 border-[#E11D48]/60 text-[#E11D48]'
                          : 'bg-[#0A0A0B]/70 border-zinc-700/70 text-zinc-200 hover:text-white hover:border-zinc-400'
                      }`}
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isSaved ? 'fill-[#E11D48]' : 'stroke-[1.9]'
                        }`}
                      />
                    </button>

                    {/* Hover Micro-Interaction Action Bar */}
                    <div className="absolute inset-x-0 bottom-0 p-3 flex items-center gap-2 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-100 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 sm:focus-within:opacity-100 sm:focus-within:translate-y-0 transition-all duration-200">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 bg-[#141417]/95 text-[#F4F4F5] border border-zinc-700 text-xs font-semibold hover:bg-zinc-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                      >
                        <Eye className="w-3.5 h-3.5 stroke-[2]" />
                        <span>{t.quickView}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 py-2 bg-[#F4F4F5] text-[#0A0A0B] text-xs font-semibold hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[2.25]" />
                        <span>{t.quickAdd}</span>
                      </button>
                    </div>
                  </div>

                  {/* Unboxed Product Metadata */}
                  <div className="flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs text-zinc-500 mb-1.5">
                      <span>{localized.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{localized.subcategory}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">{product.sku}</span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 mt-auto pt-0.5">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="text-start text-[17px] font-semibold text-[#F4F4F5] group-hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                      >
                        {localized.name}
                      </button>
                      <span className="font-mono text-[15px] font-medium text-[#F4F4F5] tabular-nums shrink-0">
                        {formatPrice(product.price, currency, lang)}
                      </span>
                    </div>

                    <p className="text-xs text-zinc-500 mt-1.5">
                      {product.colorways.length}{' '}
                      {product.colorways.length === 1 ? t.colorway : t.colorways}
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span dir="ltr" className="inline-block">
                        {localized.getSizeLabel(product.sizes[0])}
                        {product.sizes.length > 1
                          ? `–${localized.getSizeLabel(product.sizes[product.sizes.length - 1])}`
                          : ''}
                      </span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
