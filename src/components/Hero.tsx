import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/products.js';

interface HeroProps {
  onShopCollection: () => void;
  onExploreGifts: () => void;
  productCount: number;
}

export default function Hero({ onShopCollection, onExploreGifts, productCount }: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="bg-gradient-to-br from-[#FBE2EE] via-[#FAF7FA] to-[#DCEDFB] border-b border-[#E6DCE6]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-center lg:pr-4 order-2 lg:order-1">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#595254] mb-4">
              Official-Style Collection · Baby Pink &amp; Blue
            </p>
            <h1 className="font-serif text-[clamp(2.25rem,4.2vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-[#231F20] font-medium mb-5">
              All Your Favorite Disney World Characters
            </h1>
            <p className="text-base sm:text-[17px] leading-[1.65] text-[#4E4749] max-w-md mb-8">
              Mickey Mouse, Minnie Mouse, Frozen&apos;s Elsa, Rapunzel, Cinderella, Belle, Ariel,
              Snow White, Donald Duck, Winnie the Pooh, and Stitch — together in one boutique store.
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onShopCollection}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#231F20] text-white text-sm font-medium tracking-wide hover:bg-[#E05297] transition-colors cursor-pointer whitespace-nowrap"
              >
                Shop All Characters
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onExploreGifts}
                className="text-sm font-medium text-[#231F20] border-b border-[#231F20]/40 hover:border-[#E05297] hover:text-[#E05297] pb-1 transition-colors cursor-pointer whitespace-nowrap"
              >
                Grand Friends Gift Set
              </button>
            </div>

            <div className="mt-10 pt-6 border-t border-[#231F20]/10 flex items-center gap-8 text-xs text-[#4E4749]">
              <div>
                <p className="font-serif text-lg text-[#231F20] font-semibold tabular-nums">
                  {productCount}
                </p>
                <p>Disney characters</p>
              </div>
              <div className="w-px h-8 bg-[#231F20]/10" aria-hidden="true" />
              <div>
                <p className="font-serif text-lg text-[#231F20] font-semibold tabular-nums">₹1,500</p>
                <p>Free shipping over</p>
              </div>
              <div className="w-px h-8 bg-[#231F20]/10" aria-hidden="true" />
              <div>
                <p className="font-serif text-lg text-[#231F20] font-semibold tabular-nums">4.9 / 5</p>
                <p>Parent rating</p>
              </div>
            </div>
          </div>

          {/* Editorial Group Photography Column */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex items-center">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-[#FBE0EC] to-[#D8ECFA] shadow-[0_20px_50px_-24px_rgba(35,31,32,0.18)]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Group portrait of Disney World character toys including Elsa, Rapunzel, Cinderella, Belle, Ariel, Winnie the Pooh, Minnie Mouse, Mickey Mouse, and Stitch against a dreamy baby pink and baby blue backdrop"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FBE0EC] to-[#D8ECFA] p-10 text-center">
                  <span className="font-serif text-3xl text-[#231F20]">DISNEY WORLD</span>
                  <span className="text-sm text-[#595254] mt-2">
                    Mickey, Frozen, Rapunzel, Winnie the Pooh &amp; Friends
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
