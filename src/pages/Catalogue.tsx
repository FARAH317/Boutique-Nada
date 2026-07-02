import { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { allColors, products } from '../lib/mockData';
import ProductCard from '../components/ui/ProductCard';
import QuickViewModal from '../components/ui/QuickViewModal';
import type { Product } from '../lib/types';

const PAGE_SIZE = 8;
const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes)));

type SortKey = 'pertinence' | 'prix-asc' | 'prix-desc' | 'popularite' | 'nouveautes';

export default function Catalogue() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [loading, setLoading] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(32000);
  const [onlyPromo, setOnlyPromo] = useState(searchParams.get('filtre') === 'promotions');
  const [onlyNew, setOnlyNew] = useState(searchParams.get('filtre') === 'nouveautes');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [sort, setSort] = useState<SortKey>('pertinence');
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  function toggle<T>(list: T[], value: T, setter: (v: T[]) => void) {
    setter(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  const filtered = useMemo(() => {
    let result = products.filter((p) => {
      if (selectedSizes.length && !p.sizes.some((s) => selectedSizes.includes(s))) return false;
      if (selectedColors.length && !p.colors.some((c) => selectedColors.includes(c.name))) return false;
      if (p.price > maxPrice) return false;
      if (onlyPromo && !p.isPromo) return false;
      if (onlyNew && !p.isNew) return false;
      if (onlyInStock && !p.inStock) return false;
      if (query && !p.name.toLowerCase().includes(query.toLowerCase())) return false;
      return true;
    });

    switch (sort) {
      case 'prix-asc': result = [...result].sort((a, b) => a.price - b.price); break;
      case 'prix-desc': result = [...result].sort((a, b) => b.price - a.price); break;
      case 'popularite': result = [...result].sort((a, b) => b.popularity - a.popularity); break;
      case 'nouveautes': result = [...result].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)); break;
    }
    return result;
  }, [selectedSizes, selectedColors, maxPrice, onlyPromo, onlyNew, onlyInStock, query, sort]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedSizes, selectedColors, maxPrice, onlyPromo, onlyNew, onlyInStock, query, sort]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && visibleCount < filtered.length && !loading) {
          setLoading(true);
          setTimeout(() => {
            setVisibleCount((c) => c + PAGE_SIZE);
            setLoading(false);
          }, 450);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visibleCount, filtered.length, loading]);

  function clearFilters() {
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(32000);
    setOnlyPromo(false);
    setOnlyNew(false);
    setOnlyInStock(false);
    setQuery('');
    setSearchParams({});
  }

  const activeFilterCount =
    selectedSizes.length + selectedColors.length +
    (onlyPromo ? 1 : 0) + (onlyNew ? 1 : 0) + (onlyInStock ? 1 : 0) + (maxPrice < 32000 ? 1 : 0);

  const filtersPanel = (
    <div className="space-y-8">
      <div>
        <p className="text-xs tracking-[0.18em] uppercase mb-3 text-[#171310]">Recherche</p>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Rechercher un caftan..."
          className="w-full border border-[#E5DDCB] px-3 py-2 text-sm outline-none focus:border-[#C6A15B] bg-transparent"
        />
      </div>

      <div>
        <p className="text-xs tracking-[0.18em] uppercase mb-3 text-[#171310]">Prix max : {maxPrice.toLocaleString('fr-FR')} DA</p>
        <input
          type="range"
          min={20000}
          max={32000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#C6A15B]"
        />
      </div>

      <div>
        <p className="text-xs tracking-[0.18em] uppercase mb-3 text-[#171310]">Taille</p>
        <div className="flex flex-wrap gap-2">
          {allSizes.map((size) => (
            <button
              key={size}
              onClick={() => toggle(selectedSizes, size, setSelectedSizes)}
              className={`text-xs px-3 py-1.5 border transition-colors ${
                selectedSizes.includes(size) ? 'bg-[#171310] text-white border-[#171310]' : 'border-[#E5DDCB] text-[#6B6156]'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-xs tracking-[0.18em] uppercase mb-3 text-[#171310]">Couleur</p>
        <div className="flex flex-wrap gap-2">
          {allColors.map((color) => (
            <button
              key={color.name}
              onClick={() => toggle(selectedColors, color.name, setSelectedColors)}
              aria-label={color.name}
              title={color.name}
              className={`w-7 h-7 rounded-full border-2 ${
                selectedColors.includes(color.name) ? 'border-[#C6A15B]' : 'border-transparent'
              }`}
              style={{ backgroundColor: color.hex, boxShadow: '0 0 0 1px #E5DDCB inset' }}
            />
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <label className="flex items-center gap-2 text-sm text-[#6B6156] cursor-pointer">
          <input type="checkbox" checked={onlyPromo} onChange={(e) => setOnlyPromo(e.target.checked)} className="accent-[#C6A15B]" />
          Promotion
        </label>
        <label className="flex items-center gap-2 text-sm text-[#6B6156] cursor-pointer">
          <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} className="accent-[#C6A15B]" />
          Nouveautés
        </label>
        <label className="flex items-center gap-2 text-sm text-[#6B6156] cursor-pointer">
          <input type="checkbox" checked={onlyInStock} onChange={(e) => setOnlyInStock(e.target.checked)} className="accent-[#C6A15B]" />
          Disponible uniquement
        </label>
      </div>

      {activeFilterCount > 0 && (
        <button onClick={clearFilters} className="text-xs tracking-[0.16em] uppercase text-[#C6A15B] border-b border-[#C6A15B] pb-0.5">
          Réinitialiser ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="pt-32 pb-24 container-nada">
      <div className="mb-12 text-center">
        <p className="eyebrow">La collection</p>
        <h1 className="font-display text-4xl mt-3">Tous nos caftans</h1>
        <p className="text-sm text-[#6B6156] mt-2">{filtered.length} pièce{filtered.length > 1 ? 's' : ''} d'exception</p>
      </div>

      <div className="flex items-center justify-between mb-8 lg:hidden">
        <button onClick={() => setFiltersOpen(true)} className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase border border-[#171310] px-4 py-2">
          <SlidersHorizontal size={14} /> Filtres {activeFilterCount > 0 && `(${activeFilterCount})`}
        </button>
        <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="text-xs border border-[#E5DDCB] px-3 py-2 outline-none bg-transparent">
          <option value="pertinence">Pertinence</option>
          <option value="prix-asc">Prix croissant</option>
          <option value="prix-desc">Prix décroissant</option>
          <option value="popularite">Popularité</option>
          <option value="nouveautes">Nouveautés</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12">
        <aside className="hidden lg:block">{filtersPanel}</aside>

        <div>
          <div className="hidden lg:flex justify-end mb-8">
            <select value={sort} onChange={(e) => setSort(e.target.value as SortKey)} className="text-xs border border-[#E5DDCB] px-3 py-2 outline-none bg-transparent">
              <option value="pertinence">Trier par : Pertinence</option>
              <option value="prix-asc">Prix croissant</option>
              <option value="prix-desc">Prix décroissant</option>
              <option value="popularite">Popularité</option>
              <option value="nouveautes">Nouveautés</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <p className="font-display text-2xl mb-2">Aucune pièce ne correspond</p>
              <p className="text-sm text-[#6B6156] mb-6">Essayez d'ajuster vos filtres.</p>
              <button onClick={clearFilters} className="btn-noir">Réinitialiser les filtres</button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-14">
                {filtered.slice(0, visibleCount).map((p) => (
                  <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
                ))}
                {loading &&
                  Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="space-y-3">
                      <div className="skeleton aspect-[3/4]" />
                      <div className="skeleton h-3 w-3/4" />
                      <div className="skeleton h-3 w-1/3" />
                    </div>
                  ))}
              </div>
              {visibleCount < filtered.length && <div ref={sentinelRef} className="h-10" />}
            </>
          )}
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-[80] lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-[#FFFEF9] p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-8">
              <p className="text-sm tracking-[0.16em] uppercase">Filtres</p>
              <button onClick={() => setFiltersOpen(false)} aria-label="Fermer les filtres"><X size={20} /></button>
            </div>
            {filtersPanel}
            <button onClick={() => setFiltersOpen(false)} className="btn-noir w-full mt-8">Voir {filtered.length} résultats</button>
          </div>
        </div>
      )}

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
