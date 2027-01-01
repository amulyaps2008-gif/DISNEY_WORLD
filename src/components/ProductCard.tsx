import { useState } from 'react';
import { Check, Plus, Star } from 'lucide-react';
import type { Product, ProductEdition } from '../types';
import { formatINR } from '../utils/currency';
import ProductVisual from './ProductVisual';

interface ProductCardProps {
  product: Product;
  selectedEditionId: string;
  onSelectEdition: (productId: string, editionId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product, edition: ProductEdition) => void;
}

export default function ProductCard({
  product,
  selectedEditionId,
  onSelectEdition,
  onQuickView,
  onAddToBag,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);

  const activeEdition =
    product.editions.find((e) => e.id === selectedEditionId) ?? product.editions[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToBag(product, activeEdition);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col bg-white border border-[#E8E5E1] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_-14px_rgba(35,31,32,0.16)]">
      {/* Image Frame */}
      <button
        type="button"
        onClick={() => onQuickView(product)}
        aria-label={`View details for ${product.name}`}
        className="relative block w-full aspect-[4/3] overflow-hidden bg-[#F4F1EC] text-left cursor-pointer"
      >
        <ProductVisual
          product={product}
          edition={activeEdition}
          className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
        {product.tag && (
          <span className="absolute top-3 left-3 text-[11px] font-medium tracking-wider uppercase text-[#231F20] bg-[#FAF9F6]/92 px-2.5 py-1">
            {product.tag}
          </span>
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-5">
        {/* Quiet Unboxed Metadata */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#595254] mb-1.5">
          <span className="uppercase tracking-[0.06em] truncate">{product.category}</span>
          <span className="inline-flex items-center gap-1 shrink-0 tabular-nums">
            <Star className="w-3.5 h-3.5 fill-[#E05297] text-[#E05297]" />
            <span className="font-medium text-[#231F20]">{product.rating.toFixed(1)}</span>
          </span>
        </div>

        {/* Product Title */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="text-left cursor-pointer"
        >
          <h3 className="font-serif text-[19px] leading-snug font-medium text-[#231F20] group-hover:text-[#E05297] transition-colors">
            {product.name}
          </h3>
        </button>

        {/* Short 1-line Highlight */}
        <p className="text-[13px] text-[#595254] mt-1 line-clamp-1">{product.highlight}</p>

        {/* Edition Swatches + Active Edition Label */}
        <div className="flex items-center justify-between gap-3 mt-4 pt-3.5 border-t border-[#F0ECE7]">
          <div className="flex items-center gap-2" role="group" aria-label={`Editions for ${product.name}`}>
            {product.editions.map((edition) => {
              const isSelected = edition.id === activeEdition.id;
              return (
                <button
                  key={edition.id}
                  type="button"
                  onClick={() => onSelectEdition(product.id, edition.id)}
                  aria-label={`Select ${edition.label}`}
                  aria-pressed={isSelected}
                  title={edition.label}
                  className={`w-5 h-5 rounded-full transition-transform cursor-pointer flex items-center justify-center ${
                    isSelected
                      ? 'ring-1 ring-[#231F20] ring-offset-2 ring-offset-white scale-105'
                      : 'border border-[#D5CEC7] hover:scale-110'
                  }`}
                  style={{ backgroundColor: edition.swatch }}
                />
              );
            })}
          </div>
          <span className="text-xs text-[#595254] truncate">{activeEdition.label}</span>
        </div>

        {/* Price + Quick Add Row */}
        <div className="mt-4 flex items-center justify-between gap-3 pt-1">
          <span className="text-base font-semibold text-[#231F20] tabular-nums">
            {formatINR(product.price)}
          </span>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              justAdded
                ? 'bg-[#E05297] text-white'
                : 'bg-[#231F20] text-white hover:bg-[#E05297]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Added
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5" />
                Add to Bag
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
