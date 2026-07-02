import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, Minus, Plus, Ruler, Share2, Truck, X } from 'lucide-react';
import { getProductBySlug, getRelatedProducts, products } from '../lib/mockData';
import StarRating from '../components/ui/StarRating';
import ProductCard from '../components/ui/ProductCard';
import { useCartStore } from '../store/useCartStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { useToastStore } from '../store/useToastStore';
import { useRecentlyViewedStore } from '../store/useRecentlyViewedStore';

function formatPrice(price: number) {
  return `${price.toLocaleString('fr-FR')} DA`;
}

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = slug ? getProductBySlug(slug) : undefined;

  const addItem = useCartStore((s) => s.addItem);
  const { isWishlisted, toggle } = useWishlistStore();
  const showToast = useToastStore((s) => s.show);
  const { productIds: recentIds, add: addRecent } = useRecentlyViewedStore();

  const [activeImage, setActiveImage] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const [size, setSize] = useState(product?.sizes[0] ?? '');
  const [color, setColor] = useState(product?.colors[0]?.name ?? '');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  useEffect(() => {
    if (product) addRecent(product.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product?.id]);

  if (!product) {
    return (
      <div className="pt-40 pb-24 container-nada text-center">
        <p className="font-display text-3xl mb-4">Produit introuvable</p>
        <Link to="/catalogue" className="btn-noir inline-block">Retour au catalogue</Link>
      </div>
    );
  }

  const related = getRelatedProducts(product);
  const recentlyViewed = products.filter((p) => recentIds.includes(p.id) && p.id !== product.id).slice(0, 4);
  const wished = isWishlisted(product.id);

  function handleAddToCart(buyNow = false) {
    if (!product) return;
    addItem({ productId: product.id, size, color, quantity });
    showToast(`${product.name} ajouté au panier`);
    if (buyNow) navigate('/panier');
  }

  function handleShare() {
    if (navigator.share) {
      navigator.share({ title: product!.name, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Lien copié dans le presse-papiers', 'info');
    }
  }

  return (
    <div className="pt-32 pb-24">
      <div className="container-nada">
        <nav className="text-xs text-[#6B6156] mb-10 flex items-center gap-2">
          <Link to="/" className="hover:text-[#171310]">Accueil</Link> /
          <Link to="/catalogue" className="hover:text-[#171310]">Catalogue</Link> /
          <span className="text-[#171310]">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <div>
            <div
              className="relative aspect-[3/4] bg-[#F3E9D8] overflow-hidden cursor-zoom-in"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setZoom({ x: ((e.clientX - rect.left) / rect.width) * 100, y: ((e.clientY - rect.top) / rect.height) * 100 });
              }}
              onMouseLeave={() => setZoom(null)}
            >
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-200"
                style={zoom ? { transform: 'scale(1.9)', transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
              />
            </div>
            <div className="flex gap-3 mt-4">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-20 aspect-[3/4] overflow-hidden border ${activeImage === i ? 'border-[#C6A15B]' : 'border-transparent'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <div>
                <StarRating rating={product.rating} />
                <p className="text-xs text-[#6B6156] mt-1">{product.reviewsCount} avis</p>
              </div>
              <button onClick={handleShare} aria-label="Partager" className="flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-[#6B6156] hover:text-[#171310]">
                <Share2 size={15} /> Partager
              </button>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl mt-4">{product.name}</h1>

            <div className="flex items-center gap-3 mt-4">
              <span className="text-xl">{formatPrice(product.price)}</span>
              {product.oldPrice && <span className="text-sm text-[#6B6156] line-through">{formatPrice(product.oldPrice)}</span>}
              {product.isPromo && <span className="bg-gradient-to-r from-[#C6A15B] to-[#9C7B3D] text-[#171310] text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 font-medium">Promotion</span>}
            </div>

            <p className="text-sm text-[#6B6156] leading-relaxed mt-6">{product.description}</p>

            <div className="mt-8">
              <p className="text-xs tracking-[0.18em] uppercase mb-3">Couleur : {color}</p>
              <div className="flex gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setColor(c.name)}
                    aria-label={c.name}
                    className={`w-9 h-9 rounded-full border-2 ${color === c.name ? 'border-[#C6A15B]' : 'border-transparent'}`}
                    style={{ backgroundColor: c.hex, boxShadow: '0 0 0 1px #E5DDCB inset' }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs tracking-[0.18em] uppercase">Taille</p>
                <button onClick={() => setSizeGuideOpen(true)} className="flex items-center gap-1.5 text-xs text-[#C6A15B] hover:underline">
                  <Ruler size={13} /> Guide des tailles
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-4 py-2 text-sm border transition-colors ${size === s ? 'bg-[#171310] text-white border-[#171310]' : 'border-[#E5DDCB] text-[#6B6156]'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <p className="text-xs tracking-[0.18em] uppercase mb-3">Quantité</p>
              <div className="flex items-center border border-[#E5DDCB] w-fit">
                <button onClick={() => setQuantity((q) => Math.max(1, q - 1))} className="p-3" aria-label="Diminuer la quantité"><Minus size={14} /></button>
                <span className="w-10 text-center text-sm">{quantity}</span>
                <button onClick={() => setQuantity((q) => q + 1)} className="p-3" aria-label="Augmenter la quantité"><Plus size={14} /></button>
              </div>
            </div>

            <div className="flex gap-3 mt-10">
              <button onClick={() => handleAddToCart(false)} disabled={!product.inStock} className="btn-noir flex-1 disabled:opacity-50">
                {product.inStock ? 'Ajouter au panier' : 'Indisponible'}
              </button>
              <button onClick={() => toggle(product.id)} aria-label="Ajouter aux favoris" className="w-14 border border-[#171310] flex items-center justify-center shrink-0">
                <Heart size={18} className={wished ? 'fill-[#C6A15B] text-[#C6A15B]' : ''} />
              </button>
            </div>
            <button onClick={() => handleAddToCart(true)} disabled={!product.inStock} className="w-full text-center mt-3 text-xs tracking-[0.18em] uppercase border-b border-[#171310] pb-1 disabled:opacity-40 w-fit mx-auto block">
              Acheter maintenant
            </button>

            <div className="flex items-center gap-3 mt-8 text-xs text-[#6B6156]">
              <Truck size={16} /> Livraison disponible vers les 58 wilayas — paiement à la livraison accepté.
            </div>

            <div className="mt-10 border-t border-[#E5DDCB] pt-6">
              <p className="text-xs tracking-[0.18em] uppercase mb-3">Composition</p>
              <ul className="space-y-1.5 text-sm text-[#6B6156]">
                {product.composition.map((d) => <li key={d}>• {d}</li>)}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 max-w-2xl">
          <h2 className="font-display text-2xl mb-8">Avis clients</h2>
          <div className="space-y-6">
            {product.reviews.map((r) => (
              <div key={r.id} className="border-b border-[#E5DDCB] pb-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm">{r.author}</p>
                  <span className="text-xs text-[#B8AD97]">{new Date(r.date).toLocaleDateString('fr-FR')}</span>
                </div>
                <StarRating rating={r.rating} />
                <p className="text-sm text-[#6B6156] mt-2">{r.comment}</p>
              </div>
            ))}
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-24">
            <h2 className="font-display text-2xl mb-10">Vous aimerez aussi</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}

        {recentlyViewed.length > 0 && (
          <div className="mt-24">
            <h2 className="font-display text-2xl mb-10">Récemment consultés</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
              {recentlyViewed.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      {sizeGuideOpen && (
        <div className="fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4" onClick={() => setSizeGuideOpen(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-[#FFFEF9] max-w-lg w-full p-7">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display text-xl">Guide des tailles</h3>
              <button onClick={() => setSizeGuideOpen(false)} aria-label="Fermer"><X size={20} /></button>
            </div>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E5DDCB] text-left text-xs uppercase tracking-wider text-[#6B6156]">
                  <th className="py-2">Taille</th><th className="py-2">Poitrine</th><th className="py-2">Taille</th><th className="py-2">Longueur</th>
                </tr>
              </thead>
              <tbody>
                {product.sizeGuide.map((row) => (
                  <tr key={row.size} className="border-b border-[#F0EAD9]">
                    <td className="py-2 font-medium">{row.size}</td>
                    <td className="py-2 text-[#6B6156]">{row.poitrine}</td>
                    <td className="py-2 text-[#6B6156]">{row.taille}</td>
                    <td className="py-2 text-[#6B6156]">{row.longueur}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
