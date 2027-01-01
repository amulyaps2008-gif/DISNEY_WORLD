import { useState, useEffect } from 'react';
import { Check, Minus, Plus, Star, X } from 'lucide-react';
import type { Product, ProductEdition } from '../types';
import { formatINR } from '../utils/currency';
import ProductVisual from './ProductVisual';

interface QuickViewModalProps {
  product: Product | null;
  initialEditionId: string;
  onClose: () => void;
  onAddToBag: (product: Product, edition: ProductEdition, quantity: number) => void;
}

export default function QuickViewModal({
  product,
  initialEditionId,
  onClose,
  onAddToBag,
}: QuickViewModalProps) {
  const [editionId, setEditionId] = useState(initialEditionId);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setEditionId(initialEditionId || product.editions[0].id);
      setQuantity(1);
    }
  }, [product, initialEditionId]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeEdition =
    product.editions.find((e) => e.id === editionId) ?? product.editions[0];

  const handleAdd = () => {
    onAddToBag(product, activeEdition, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#231F20]/45 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white border border-[#E8E5E1] shadow-2xl animate-modal-rise"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 text-[#231F20] hover:text-[#E05297] border border-[#E8E5E1] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Gallery Preview */}
          <div className="md:col-span-6 bg-[#F4F1EC] relative min-h-[260px] sm:min-h-[360px]">
            <ProductVisual product={product} edition={activeEdition} />
          </div>

          {/* Purchase & Details Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#595254] mb-2">
                <span className="uppercase tracking-[0.06em]">{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>Ages {product.ageRange}</span>
              </div>

              <h2
                id="quick-view-title"
                className="font-serif text-2xl sm:text-[28px] leading-tight text-[#231F20] font-medium"
              >
                {product.name}
              </h2>

              <div className="flex items-center gap-3 mt-2.5">
                <span className="text-xl font-semibold text-[#231F20] tabular-nums">
                  {formatINR(product.price)}
                </span>
                <span className="text-[#E8E5E1]" aria-hidden="true">
                  |
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#595254] tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-[#E05297] text-[#E05297]" />
                  <strong className="text-[#231F20] font-medium">{product.rating.toFixed(1)}</strong>
                  <span>({product.reviewCount} reviews)</span>
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#595254] mt-4">
                {product.description}
              </p>

              {/* Edition Selector */}
              <div className="mt-5 pt-5 border-t border-[#E8E5E1]">
                <div className="flex items-center justify-between text-xs mb-2.5">
                  <span className="font-medium text-[#231F20]">Edition / Style</span>
                  <span className="text-[#595254]">{activeEdition.label}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.editions.map((edition) => {
                    const isSelected = edition.id === activeEdition.id;
                    return (
                      <button
                        key={edition.id}
                        type="button"
                        onClick={() => setEditionId(edition.id)}
                        className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#231F20] bg-[#FAF9F6] text-[#231F20] font-medium'
                            : 'border-[#E8E5E1] text-[#595254] hover:border-[#231F20]/50'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: edition.swatch }}
                        />
                        {edition.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* What's in the Box */}
              <div className="mt-5 pt-5 border-t border-[#E8E5E1]">
                <h3 className="text-xs font-semibold uppercase tracking-[0.06em] text-[#231F20] mb-2.5 font-sans">
                  What&apos;s in the box
                </h3>
                <ul className="space-y-1.5">
                  {product.whatsIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-[#595254]">
                      <Check className="w-3.5 h-3.5 text-[#E05297] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {product.dimensions && (
                  <p className="text-[11px] text-[#7D7477] mt-3">{product.dimensions}</p>
                )}
              </div>
            </div>

            {/* Quantity + CTA */}
            <div className="mt-6 pt-5 border-t border-[#E8E5E1] flex items-center gap-3">
              <div className="inline-flex items-center border border-[#E8E5E1] bg-[#FAF9F6]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-3 text-[#231F20] hover:text-[#E05297] transition-colors cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-8 text-center text-sm font-medium tabular-nums text-[#231F20]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="p-3 text-[#231F20] hover:text-[#E05297] transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-3 px-5 bg-[#231F20] text-white text-sm font-medium tracking-wide hover:bg-[#E05297] transition-colors cursor-pointer tabular-nums"
              >
                Add to Bag — {formatINR(product.price * quantity)}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
