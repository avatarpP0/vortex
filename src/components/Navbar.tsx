import { ShoppingBag } from 'lucide-react';
import { FilterCategory } from '../types';

interface NavbarProps {
  cartCount: number;
  activeCategory: FilterCategory;
  onSelectCategory: (category: FilterCategory) => void;
  onOpenCart: () => void;
}

const NAV_ITEMS: { label: string; category: FilterCategory }[] = [
  { label: 'Shop', category: 'All' },
  { label: 'Shoes', category: 'Shoes' },
  { label: 'Hoodies', category: 'Hoodies' },
  { label: 'Accessories', category: 'Accessories' },
];

export default function Navbar({
  cartCount,
  activeCategory,
  onSelectCategory,
  onOpenCart,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#0A0A0B]/90 backdrop-blur-md border-b border-zinc-800/80">
      <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          className="font-display text-2xl sm:text-[1.75rem] font-extrabold tracking-[0.06em] text-[#F4F4F5] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
        >
          VORTEX
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeCategory === item.category;
            return (
              <a
                key={item.category}
                href="#catalog"
                onClick={() => onSelectCategory(item.category)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A0B] ${
                  isActive
                    ? 'text-[#F4F4F5]'
                    : 'text-zinc-400 hover:text-[#F4F4F5]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#E11D48] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Bag drawer trigger) */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Open shopping bag with ${cartCount} item${cartCount === 1 ? '' : 's'}`}
          className="inline-flex items-center gap-2.5 px-4 py-2 min-h-[40px] bg-[#F4F4F5] text-[#0A0A0B] text-xs font-semibold tracking-wide hover:bg-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0B]"
        >
          <ShoppingBag className="w-4 h-4 stroke-[2]" />
          <span>Bag</span>
          <span className="font-mono tabular-nums text-[11px] bg-[#0A0A0B] text-[#F4F4F5] px-1.5 py-0.5 leading-none">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
