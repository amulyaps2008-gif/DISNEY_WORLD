import { useState, useEffect, useRef } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import type { ProductCategory } from '../types';

interface NavbarProps {
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  isSearchOpen: boolean;
  onToggleSearch: (open: boolean) => void;
  bagCount: number;
  onOpenBag: () => void;
  onScrollToCatalog: () => void;
}

const NAV_LINKS: Array<{ label: string; category: ProductCategory }> = [
  { label: 'Shop All', category: 'All' },
  { label: 'Mickey & Friends', category: 'Mickey & Friends' },
  { label: 'Princesses', category: 'Princesses' },
  { label: 'Plush & Gifts', category: 'Plush & Gifts' },
];

export default function Navbar({
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  isSearchOpen,
  onToggleSearch,
  bagCount,
  onOpenBag,
  onScrollToCatalog,
}: NavbarProps) {
  const [showBanner, setShowBanner] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isSearchOpen]);

  const handleNavClick = (category: ProductCategory) => {
    onSelectCategory(category);
    setMobileMenuOpen(false);
    onScrollToCatalog();
  };

  return (
    <div className="sticky top-0 z-40">
      {/* Slim Announcement Bar */}
      {showBanner && (
        <div className="bg-[#231F20] text-[#FAF9F6] h-8 sm:h-9 px-4 flex items-center justify-center relative text-[11px] sm:text-xs tracking-wide">
          <p className="truncate pr-7 text-center font-normal">
            <span>Complimentary shipping on orders over ₹1,500</span>
            <span className="mx-2 text-[#D4A3B8]" aria-hidden="true">
              ·
            </span>
            <span>
              Use code <strong className="font-semibold text-[#F4C4D9]">DISNEY10</strong> for 10% off
            </span>
          </p>
          <button
            type="button"
            onClick={() => setShowBanner(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2 sm:right-4 p-1 text-[#D4CFCB] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main 3-Zone Sticky Navigation Bar */}
      <header className="bg-gradient-to-r from-[#FDF2F7]/95 via-[#FAF9FC]/95 to-[#EAF4FC]/95 backdrop-blur-md border-b border-[#E6DCE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Brand Wordmark (single text element) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden p-2 -ml-2 text-[#231F20] hover:text-[#E05297] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onSelectCategory('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.06em] text-[#231F20] whitespace-nowrap shrink-0 hover:text-[#E05297] transition-colors"
            >
              DISNEY WORLD
            </a>
          </div>

          {/* Zone 2: Clean single-line category links */}
          <nav
            aria-label="Primary categories"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#595254]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeCategory === link.category;
              return (
                <button
                  key={link.category}
                  type="button"
                  onClick={() => handleNavClick(link.category)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#231F20] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:bg-[#E05297]'
                      : 'hover:text-[#231F20]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Search toggle & Shopping Bag */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSearch(!isSearchOpen)}
              aria-label={isSearchOpen ? 'Close search' : 'Open search'}
              aria-expanded={isSearchOpen}
              className="p-2 text-[#231F20] hover:text-[#E05297] transition-colors cursor-pointer rounded-full"
            >
              {isSearchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag (${bagCount} items)`}
              className="inline-flex items-center gap-2 px-3.5 py-2 bg-[#231F20] text-white text-xs font-medium tracking-wide rounded-full hover:bg-[#3A3436] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#E05297] text-white text-[11px] font-semibold tabular-nums leading-none">
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {/* Expandable Real-Time Search Bar */}
        {isSearchOpen && (
          <div className="border-t border-[#E8E5E1] bg-white animate-fade-in">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-3">
              <Search className="w-4 h-4 text-[#8C8385] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (e.target.value.trim().length > 0) {
                    onScrollToCatalog();
                  }
                }}
                placeholder="Search Mickey, Minnie, Frozen, Rapunzel, Pooh, Stitch, Cinderella..."
                className="w-full text-sm text-[#231F20] placeholder:text-[#8C8385] bg-transparent focus:outline-none py-1"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="text-xs font-medium text-[#595254] hover:text-[#231F20] whitespace-nowrap cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        )}

        {/* Mobile Category Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile categories"
            className="lg:hidden border-t border-[#E8E5E1] bg-white px-4 py-4 animate-fade-in"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeCategory === link.category;
                return (
                  <button
                    key={link.category}
                    type="button"
                    onClick={() => handleNavClick(link.category)}
                    className={`text-left px-3 py-2.5 text-sm rounded-md transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#FAF9F6] text-[#E05297] font-semibold'
                        : 'text-[#231F20] hover:bg-[#FAF9F6]'
                    }`}
                  >
                    {link.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>
    </div>
  );
}
