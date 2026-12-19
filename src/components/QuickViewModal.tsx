import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { getLocalizedProduct, UI_TEXT } from '../i18n';
import { Language, Product } from '../types';
import ProductImage from './ProductImage';

interface QuickViewModalProps {
  lang: Language;
  product: Product | null;
  onClose: () => void;
  onAddToCart: (
    product: Product,
    size: string,
    colorway: string,
    quantity: number
  ) => void;
}

export default function QuickViewModal({
  lang,
  product,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColorway, setSelectedColorway] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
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

                <p className="font-mono text-xl font-medium text-[#F4F4F5] tabular-nums mt-1.5">
                  ${product.price}
                </p>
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

              {/* Size Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-zinc-400">
                    {t.selectSize}
                  </span>
                  <span className="text-zinc-500">{t.inStock}</span>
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
                <span className="font-mono tabular-nums">${lineTotal}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
