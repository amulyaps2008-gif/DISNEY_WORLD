import { useState, useMemo, useEffect, useRef } from 'react';
import { ArrowUpDown, SearchX } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from './data/products.js';
import {
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
  STANDARD_SHIPPING_FEE,
  type CartItem,
  type OrderConfirmation,
  type Product,
  type ProductCategory,
  type ProductEdition,
} from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import QuickViewModal from './components/QuickViewModal';
import BagDrawer from './components/BagDrawer';
import CheckoutModal from './components/CheckoutModal';
import Footer from './components/Footer';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const STORAGE_CART_KEY = 'disney_world_cart_v1';
const STORAGE_PROMO_KEY = 'disney_world_promo_v1';

const typedProducts = PRODUCTS as Product[];
const typedCategories = CATEGORIES as ProductCategory[];

function loadStoredCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadStoredPromo(): string | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_PROMO_KEY);
    return raw === PROMO_CODE ? raw : null;
  } catch {
    return null;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Track active swatch edition per product card
  const [selectedEditions, setSelectedEditions] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const p of typedProducts) {
      initial[p.id] = p.editions[0].id;
    }
    return initial;
  });

  // Cart & promo persisted to localStorage
  const [cart, setCart] = useState<CartItem[]>(loadStoredCart);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(loadStoredPromo);

  // Drawers & Modals
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState<OrderConfirmation | null>(null);

  const catalogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (appliedPromo) {
        window.localStorage.setItem(STORAGE_PROMO_KEY, appliedPromo);
      } else {
        window.localStorage.removeItem(STORAGE_PROMO_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [appliedPromo]);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Filtered & sorted catalog
  const visibleProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const filtered = typedProducts.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        (product.character?.toLowerCase().includes(query) ?? false) ||
        (product.keywords?.some((kw) => kw.toLowerCase().includes(query)) ?? false) ||
        product.highlight.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query)
      );
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else {
      sorted.sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  // Cart computations
  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const resolvedCartItems = useMemo(
    () =>
      cart
        .map((item) => {
          const product = typedProducts.find((p) => p.id === item.productId);
          if (!product) return null;
          const edition =
            product.editions.find((e) => e.id === item.editionId) ?? product.editions[0];
          return {
            key: item.key,
            name: product.name,
            editionLabel: edition.label,
            editionSwatch: edition.swatch,
            quantity: item.quantity,
            unitPrice: product.price,
            lineTotal: product.price * item.quantity,
          };
        })
        .filter((entry): entry is NonNullable<typeof entry> => entry !== null),
    [cart]
  );

  const subtotal = useMemo(
    () => resolvedCartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [resolvedCartItems]
  );

  const discount = appliedPromo === PROMO_CODE ? Math.round(subtotal * PROMO_DISCOUNT_RATE) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const total = afterDiscount + shipping;

  // Handlers
  const handleSelectEdition = (productId: string, editionId: string) => {
    setSelectedEditions((prev) => ({ ...prev, [productId]: editionId }));
  };

  const handleAddToBag = (
    product: Product,
    edition: ProductEdition,
    quantity = 1
  ) => {
    const key = `${product.id}::${edition.id}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { key, productId: product.id, editionId: edition.id, quantity }];
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleApplyPromo = (code: string): boolean => {
    if (code === PROMO_CODE) {
      setAppliedPromo(PROMO_CODE);
      return true;
    }
    return false;
  };

  const handleOpenCheckout = () => {
    setOrderConfirmation(null);
    setIsBagOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderComplete = (confirmation: OrderConfirmation) => {
    setOrderConfirmation(confirmation);
    setCart([]);
    setAppliedPromo(null);
  };

  const handleCloseCheckout = () => {
    setIsCheckoutOpen(false);
    setOrderConfirmation(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#FDF3F7] via-[#FAF9FC] to-[#EEF6FC] text-[#231F20]">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isSearchOpen={isSearchOpen}
        onToggleSearch={setIsSearchOpen}
        bagCount={bagCount}
        onOpenBag={() => setIsBagOpen(true)}
        onScrollToCatalog={scrollToCatalog}
      />

      <main className="flex-1">
        <Hero
          productCount={typedProducts.length}
          onShopCollection={() => {
            setActiveCategory('All');
            scrollToCatalog();
          }}
          onExploreGifts={() => {
            setActiveCategory('Plush & Gifts');
            scrollToCatalog();
          }}
        />

        {/* Product Catalog Section */}
        <section
          ref={catalogRef}
          id="catalog"
          className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16"
        >
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs uppercase tracking-[0.1em] text-[#595254] mb-1.5">
                Boutique Catalog
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231F20]">
                {activeCategory === 'All' ? 'The Collection' : activeCategory}
              </h2>
            </div>

            <p className="text-xs text-[#595254] tabular-nums">
              Showing <strong className="text-[#231F20] font-medium">{visibleProducts.length}</strong>{' '}
              {visibleProducts.length === 1 ? 'item' : 'items'}
              {searchQuery.trim() && (
                <>
                  {' '}
                  for &ldquo;<span className="text-[#231F20]">{searchQuery.trim()}</span>&rdquo;
                </>
              )}
            </p>
          </div>

          {/* Filter Tabs + Sort Control */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E8E5E1]">
            <div
              className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1"
              role="tablist"
              aria-label="Filter products by category"
            >
              {typedCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#231F20] text-white'
                        : 'text-[#595254] hover:text-[#231F20] hover:bg-[#EFECE7]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#595254]" />
              <label htmlFor="catalog-sort" className="text-xs text-[#595254] whitespace-nowrap">
                Sort:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="text-xs font-medium text-[#231F20] bg-white border border-[#E8E5E1] px-3 py-2 focus:outline-none focus:border-[#231F20] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {visibleProducts.length === 0 ? (
            <div className="bg-white border border-[#E8E5E1] py-16 px-6 text-center">
              <SearchX className="w-9 h-9 text-[#D4A3B8] mx-auto mb-3" strokeWidth={1.5} />
              <h3 className="font-serif text-xl text-[#231F20] mb-1">No matching items found</h3>
              <p className="text-sm text-[#595254] mb-5">
                Try clearing your search or choosing a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="px-5 py-2.5 bg-[#231F20] text-white text-xs font-medium tracking-wide hover:bg-[#E05297] transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {visibleProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  selectedEditionId={selectedEditions[product.id] ?? product.editions[0].id}
                  onSelectEdition={handleSelectEdition}
                  onQuickView={(p) => setQuickViewProduct(p)}
                  onAddToBag={(p, edition) => handleAddToBag(p, edition, 1)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer
        onSelectCategory={setActiveCategory}
        onScrollToCatalog={scrollToCatalog}
      />

      {/* Quick-View Modal */}
      <QuickViewModal
        product={quickViewProduct}
        initialEditionId={
          quickViewProduct
            ? selectedEditions[quickViewProduct.id] ?? quickViewProduct.editions[0].id
            : ''
        }
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={(product, edition, qty) => {
          handleAddToBag(product, edition, qty);
          setIsBagOpen(true);
        }}
      />

      {/* Slide-Over Shopping Bag Drawer */}
      <BagDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        cart={cart}
        products={typedProducts}
        appliedPromo={appliedPromo}
        onApplyPromo={handleApplyPromo}
        onRemovePromo={() => setAppliedPromo(null)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleOpenCheckout}
        subtotal={subtotal}
        discount={discount}
        shipping={shipping}
        total={total}
      />

      {/* Checkout & Confirmation Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={handleCloseCheckout}
        orderItems={resolvedCartItems}
        subtotal={subtotal}
        discount={discount}
        promoCodeApplied={appliedPromo}
        shipping={shipping}
        total={total}
        onOrderComplete={handleOrderComplete}
        confirmation={orderConfirmation}
      />
    </div>
  );
}
