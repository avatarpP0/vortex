import { useEffect, useState } from 'react';
import { Heart, Minus, Plus, Ruler, ShoppingBag, X } from 'lucide-react';
import { getLocalizedProduct, UI_TEXT } from '../i18n';
import { Currency, Language, Product } from '../types';
import { formatPrice } from '../utils/currency';
import ProductImage from './ProductImage';

interface QuickViewModalProps {
  lang: Language;
  currency: Currency;
  product: Product | null;
  isSaved: boolean;
  onToggleWishlist: (product: Product) => void;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    size: string,
    colorway: string,
    quantity: number
  ) => void;
}

const SHOE_SIZE_CHART = [
  ['US 7', '40', '25.0'],
  ['US 8', '41', '26.0'],
  ['US 9', '42.5', '27.0'],
  ['US 10', '44', '28.0'],
  ['US 11', '45', '29.0'],
  ['US 12', '46', '30.0'],
];

const HOODIE_SIZE_CHART = [
  ['XS', '58', '64'],
  ['S', '61', '66'],
  ['M', '64', '69'],
  ['L', '67', '72'],
  ['XL', '70', '74'],
];

export default function QuickViewModal({
  lang,
  currency,
  product,
  isSaved,
  onToggleWishlist,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColorway, setSelectedColorway] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [showSizeGuide, setShowSizeGuide] = useState<boolean>(false);
  const t = UI_TEXT[lang].quickView;

  useEffect(() => {
    if (!product) return;
    const defaultSize =
      product.sizes.length >= 4
        ? product.sizes[Math.floor(product.sizes.length / 2)]
        : product.sizes[0];
    setSelectedSize(defaultSize);
    setSelectedColorway(product.colorways[0].name);
    setQuantity(1);
    setShowSizeGuide(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const localized = getLocalizedProduct(product, lang);
  const lineTotal = product.price * quantity;

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColorway, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-vortex-fade"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#121215] border border-zinc-800 shadow-2xl animate-vortex-scale"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="absolute top-4 end-4 z-10 w-10 h-10 flex items-center justify-center bg-[#0A0A0B]/80 border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
        >
          <X className="w-4 h-4 stroke-[2]" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Studio Gallery */}
          <div className="lg:col-span-6 bg-[#18181B] relative min-h-[280px] sm:min-h-[360px] lg:min-h-full">
            <ProductImage
              src={product.image}
              alt={product.imageAlt}
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
            {localized.tag && (
              <span className="absolute top-4 start-4 text-[11px] font-semibold tracking-wide text-[#F4F4F5] bg-[#0A0A0B]/80 backdrop-blur-sm px-2.5 py-1 border border-zinc-700/70">
                {localized.tag}
              </span>
            )}
          </div>

          {/* Purchase Module */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                  <span>{localized.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{localized.subcategory}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{product.sku}</span>
                </div>

                <div className="flex items-baseline justify-between gap-4 pe-8 lg:pe-10">
                  <h2
                    id="quick-view-title"
                    className="font-display font-bold text-3xl sm:text-4xl text-[#F4F4F5] leading-tight"
                  >
                    {localized.name}
                  </h2>
                </div>

                <div className="flex items-center justify-between gap-4 mt-2">
                  <p className="font-mono text-xl font-medium text-[#F4F4F5] tabular-nums">
                    {formatPrice(product.price, currency, lang)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    aria-pressed={isSaved}
                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                      isSaved
                        ? 'border-[#E11D48]/60 text-[#E11D48] bg-[#E11D48]/10'
                        : 'border-zinc-800 text-zinc-400 hover:text-[#F4F4F5] hover:border-zinc-600'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${
                        isSaved ? 'fill-[#E11D48]' : 'stroke-[1.9]'
                      }`}
                    />
                    <span>{isSaved ? t.savedItem : t.saveItem}</span>
                  </button>
                </div>
              </div>

              <p className="text-sm text-zinc-400 leading-relaxed">
                {localized.description}
              </p>

              {/* Colorway Selector */}
              <div className="space-y-2.5 pt-2 border-t border-zinc-800/80">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-400">
                    {t.colorway}
                  </span>
                  <span className="text-[#F4F4F5] font-medium">
                    {localized.getColorwayLabel(selectedColorway)}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  {product.colorways.map((color) => {
                    const isSelected = selectedColorway === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColorway(color.name)}
                        aria-label={localized.getColorwayLabel(color.name)}
                        aria-pressed={isSelected}
                        className={`w-8 h-8 flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                          isSelected
                            ? 'ring-2 ring-[#F4F4F5] ring-offset-2 ring-offset-[#121215]'
                            : 'ring-1 ring-zinc-700 hover:ring-zinc-400'
                        }`}
                      >
                        <span
                          className="w-full h-full block"
                          style={{ backgroundColor: color.hex }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector + Size Guide Toggle */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-400">
                    {t.selectSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowSizeGuide((prev) => !prev)}
                    aria-expanded={showSizeGuide}
                    className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white underline underline-offset-4 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                  >
                    <Ruler className="w-3.5 h-3.5 stroke-[1.75]" />
                    <span>{showSizeGuide ? t.hideSizeGuide : t.sizeGuide}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={isSelected}
                        className={`min-w-[54px] min-h-[40px] px-3 py-2 text-xs font-semibold tabular-nums border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] ${
                          isSelected
                            ? 'bg-[#F4F4F5] text-[#0A0A0B] border-[#F4F4F5]'
                            : 'bg-[#0A0A0B] text-zinc-300 border-zinc-800 hover:border-zinc-500'
                        }`}
                      >
                        {localized.getSizeLabel(size)}
                      </button>
                    );
                  })}
                </div>

                {showSizeGuide && (
                  <div className="mt-3 p-3.5 bg-[#0A0A0B] border border-zinc-800/90 text-xs">
                    {product.category === 'Accessories' ? (
                      <p className="text-zinc-400">{t.accessoryGuideNote}</p>
                    ) : (
                      <table className="w-full text-start border-collapse">
                        <thead>
                          <tr className="border-b border-zinc-800 text-zinc-500">
                            {(product.category === 'Shoes'
                              ? t.shoeSizeHeaders
                              : t.hoodieSizeHeaders
                            ).map((header) => (
                              <th
                                key={header}
                                className="py-1.5 font-medium text-start"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="font-mono tabular-nums text-zinc-300 divide-y divide-zinc-800/60">
                          {(product.category === 'Shoes'
                            ? SHOE_SIZE_CHART
                            : HOODIE_SIZE_CHART
                          ).map((row) => (
                            <tr key={row[0]}>
                              <td className="py-1.5 text-[#F4F4F5]">{row[0]}</td>
                              <td className="py-1.5">{row[1]}</td>
                              <td className="py-1.5">{row[2]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}
                  </div>
                )}

                <p className="text-xs text-zinc-500">{localized.fitNote}</p>
              </div>

              {/* Material Specifications */}
              <div className="space-y-2 pt-3 border-t border-zinc-800/80">
                <h3 className="text-xs font-semibold text-zinc-300">
                  {t.construction}
                </h3>
                <ul className="space-y-1.5 text-xs text-zinc-400">
                  {localized.materials.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="text-zinc-600 select-none"
                      >
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quantity & Add to Bag CTA */}
            <div className="pt-4 border-t border-zinc-800/80 flex items-center gap-3">
              <div className="inline-flex items-center border border-zinc-800 bg-[#0A0A0B]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label={t.decreaseQty}
                  className="w-10 h-11 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center font-mono text-sm tabular-nums text-[#F4F4F5]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label={t.increaseQty}
                  className="w-10 h-11 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48]"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-h-[44px] px-5 py-3 bg-[#F4F4F5] text-[#0A0A0B] text-sm font-semibold hover:bg-white transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#121215]"
              >
                <ShoppingBag className="w-4 h-4 stroke-[2]" />
                <span>{t.addToBag}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {formatPrice(lineTotal, currency, lang)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
