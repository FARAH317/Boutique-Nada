import { Link } from 'react-router-dom';
import { Eye, Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Product } from '../../lib/types';
import StarRating from './StarRating';
import { useWishlistStore } from '../../store/useWishlistStore';
import { useCartStore } from '../../store/useCartStore';
import { useToastStore } from '../../store/useToastStore';

function formatPrice(price: number) {
  return `${price.toLocaleString('fr-FR')} DA`;
}

export default function ProductCard({
  product,
  onQuickView,
}: {
  product: Product;
  onQuickView?: (product: Product) => void;
}) {
  const { isWishlisted, toggle } = useWishlistStore();
  const addItem = useCartStore((s) => s.addItem);
  const showToast = useToastStore((s) => s.show);
  const wished = isWishlisted(product.id);

  function handleAddToCart(e: React.MouseEvent) {
    e.preventDefault();
    addItem({
      productId: product.id,
      size: product.sizes[0],
      color: product.colors[0]?.name ?? '',
      quantity: 1,
    });
    showToast(`${product.name} ajouté au panier`);
  }

  function handleWishlist(e: React.MouseEvent) {
    e.preventDefault();
    toggle(product.id);
    showToast(wished ? 'Retiré des favoris' : 'Ajouté aux favoris', 'info');
  }

  function handleQuickView(e: React.MouseEvent) {
    e.preventDefault();
    onQuickView?.(product);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
      className="group card-glow"
    >
      <Link to={`/produit/${product.slug}`} className="block">
        <div className="relative overflow-hidden bg-[#F3E9D8] aspect-[3/4]">
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="bg-[#171310] text-[#E4C989] text-[10px] tracking-[0.2em] uppercase px-2.5 py-1">
                Nouveau
              </span>
            )}
            {product.isPromo && (
              <span className="bg-gradient-to-r from-[#C6A15B] to-[#9C7B3D] text-[#171310] text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 font-medium">
                Promotion
              </span>
            )}
            {!product.inStock && (
              <span className="bg-white/90 text-[#6B6156] text-[10px] tracking-[0.2em] uppercase px-2.5 py-1 border border-[#E5DDCB]">
                Épuisé
              </span>
            )}
          </div>

          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <button
              onClick={handleWishlist}
              aria-label="Ajouter aux favoris"
              className="w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center"
            >
              <Heart size={15} className={wished ? 'fill-[#C6A15B] text-[#C6A15B]' : 'text-[#171310]'} />
            </button>
            {onQuickView && (
              <button
                onClick={handleQuickView}
                aria-label="Aperçu rapide"
                className="w-9 h-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center"
              >
                <Eye size={15} className="text-[#171310]" />
              </button>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="absolute bottom-0 left-0 right-0 bg-[#171310] text-[#E4C989] text-[11px] tracking-[0.2em] uppercase py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-400 disabled:bg-[#9A9A9A]"
          >
            {product.inStock ? 'Ajouter au panier' : 'Indisponible'}
          </button>
        </div>

        <div className="mt-3 space-y-1">
          <StarRating rating={product.rating} />
          <h3 className="font-display text-[15px] text-[#171310] mt-1">{product.name}</h3>
          <div className="flex items-center gap-2">
            <span className="text-sm text-[#171310]">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-xs text-[#6B6156] line-through">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
