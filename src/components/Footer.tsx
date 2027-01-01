import { useState } from 'react';
import { ArrowRight, Award, Check, RotateCcw, ShieldCheck } from 'lucide-react';
import type { ProductCategory } from '../types';

interface FooterProps {
  onSelectCategory: (category: ProductCategory) => void;
  onScrollToCatalog: () => void;
}

export default function Footer({ onSelectCategory, onScrollToCatalog }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const navigateCategory = (cat: ProductCategory) => {
    onSelectCategory(cat);
    onScrollToCatalog();
  };

  return (
    <footer className="bg-white border-t border-[#E8E5E1]">
      {/* Editorial Trust Bar */}
      <div className="bg-[#FAF9F6] border-b border-[#E8E5E1]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            <div className="flex items-start gap-4">
              <Award className="w-6 h-6 text-[#E05297] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <h3 className="font-serif text-lg text-[#231F20] font-medium">
                  Authentic Quality
                </h3>
                <p className="text-sm text-[#595254] leading-relaxed mt-1">
                  Thoughtfully finished collector dolls, tailored fabrics, and sturdy keepsake
                  packaging inspected before dispatch.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:border-l md:border-[#E8E5E1] md:pl-10">
              <ShieldCheck
                className="w-6 h-6 text-[#E05297] shrink-0 mt-0.5"
                strokeWidth={1.5}
              />
              <div>
                <h3 className="font-serif text-lg text-[#231F20] font-medium">
                  Child-Safe Materials
                </h3>
                <p className="text-sm text-[#595254] leading-relaxed mt-1">
                  Crafted with non-toxic matte paints, FSC-certified wood frames, and smooth
                  rounded edges suited to young hands.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 md:border-l md:border-[#E8E5E1] md:pl-10">
              <RotateCcw className="w-6 h-6 text-[#E05297] shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <h3 className="font-serif text-lg text-[#231F20] font-medium">Easy Returns</h3>
                <p className="text-sm text-[#595254] leading-relaxed mt-1">
                  Enjoy simple 14-day exchanges or returns on unopened gift boxes and unused playsets
                  across India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Columns & Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Story */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="font-serif text-2xl font-semibold tracking-[0.06em] text-[#231F20]"
            >
              DISNEY WORLD
            </a>
            <p className="text-sm text-[#595254] leading-relaxed mt-3 max-w-sm">
              A modern boutique toy store celebrating Mickey Mouse, Minnie, Frozen, Rapunzel,
              Cinderella, Winnie the Pooh, Stitch, and every classic Disney World character.
            </p>
          </div>

          {/* Curated Links */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8 text-sm">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#231F20] mb-3.5 font-sans">
                Shop
              </h4>
              <ul className="space-y-2.5 text-[#595254]">
                {(['All', 'Mickey & Friends', 'Princesses', 'Plush & Gifts'] as ProductCategory[]).map(
                  (cat) => (
                    <li key={cat}>
                      <button
                        type="button"
                        onClick={() => navigateCategory(cat)}
                        className="hover:text-[#E05297] transition-colors cursor-pointer text-left"
                      >
                        {cat === 'All' ? 'Shop All' : cat}
                      </button>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#231F20] mb-3.5 font-sans">
                Customer Care
              </h4>
              <ul className="space-y-2.5 text-[#595254]">
                <li>
                  <span>Shipping over ₹1,500 free</span>
                </li>
                <li>
                  <span>Promo code: DISNEY10</span>
                </li>
                <li>
                  <span>14-day easy returns</span>
                </li>
                <li>
                  <span>care@disneyworld-toys.in</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#231F20] mb-3.5 font-sans">
              Join the Collector List
            </h4>
            <p className="text-sm text-[#595254] leading-relaxed mb-4">
              Be the first to discover new character plush drops, princess doll editions, and
              limited collector gift crates.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2.5 px-4 py-3 bg-[#FAF9F6] border border-[#E8E5E1] text-sm text-[#231F20]">
                <Check className="w-4 h-4 text-[#E05297] shrink-0" />
                <span>Welcome to the list. Watch your inbox for our next release.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate>
                <div className="flex">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="you@example.com"
                    aria-label="Email address for newsletter"
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#FAF9F6] border border-[#E8E5E1] text-[#231F20] placeholder:text-[#8C8385] focus:bg-white focus:border-[#231F20] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#231F20] text-white text-xs font-medium tracking-wide hover:bg-[#E05297] transition-colors cursor-pointer shrink-0"
                  >
                    Join
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {error && <p className="text-xs text-[#B83260] mt-2">{error}</p>}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-12 pt-6 border-t border-[#E8E5E1] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7D7477]">
          <p>© {new Date().getFullYear()} DISNEY WORLD Boutique Toy Store. All rights reserved.</p>
          <p>Prices listed in INR (₹) · Inclusive of applicable taxes</p>
        </div>
      </div>
    </footer>
  );
}
