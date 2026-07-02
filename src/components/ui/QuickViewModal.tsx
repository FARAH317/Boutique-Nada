import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import type { Product } from '../../lib/types';
import StarRating from './StarRating';
import { useCartStore } from '../../store/useCartStore';
import { useToastStore } from '../../store/useToastStore';
import { useState } from 'react';

function formatPrice(price: number) {
  return `${price.toLocaleString('fr-FR')} DA`;
}

export default function QuickViewModal({ product, onClose }: { product: Product | null; onClose: () => void }) {
  const addItem = useCartStore((s) => s.addItem);
  const showToast = useToastStore((s) => s.show);
  const [size, setSize] = useState(product?.sizes[0] ?? 'M');
  const [color, setColor] = useState(product?.colors[0]?.name ?? '');

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 z-[90] flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFEF9] max-w-3xl w-full grid grid-cols-1 sm:grid-cols-2 max-h-[90vh] overflow-y-auto"
          >
            <div className="aspect-[3/4] bg-[#F3E9D8]">
              <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-7 relative">
              <button onClick={onClose} aria-label="Fermer l'aperçu" className="absolute top-4 right-4">
                <X size={20} />
              </button>
              <StarRating rating={product.rating} />
              <h2 className="font-display text-2xl mt-3">{product.name}</h2>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-lg">{formatPrice(product.price)}</span>
                {product.oldPrice && (
                  <span className="text-sm text-[#6B6156] line-through">{formatPrice(product.oldPrice)}</span>
                )}
              </div>
              <p className="text-sm text-[#6B6156] leading-relaxed mt-4 line-clamp-3">{product.description}</p>

              <div className="mt-6">
                <p className="text-xs tracking-[0.16em] uppercase mb-2">Couleur : {color}</p>
                <div className="flex gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c.name)}
                      aria-label={c.name}
                      className={`w-8 h-8 rounded-full border-2 ${color === c.name ? 'border-[#C6A15B]' : 'border-transparent'}`}
                      style={{ backgroundColor: c.hex, boxShadow: '0 0 0 1px #E5DDCB inset' }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5">
                <p className="text-xs tracking-[0.16em] uppercase mb-2">Taille</p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-3 py-1.5 text-xs border ${size === s ? 'bg-[#171310] text-white border-[#171310]' : 'border-[#E5DDCB]'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  addItem({ productId: product.id, size, color, quantity: 1 });
                  showToast(`${product.name} ajouté au panier`);
                  onClose();
                }}
                disabled={!product.inStock}
                className="btn-noir w-full mt-7 disabled:opacity-50"
              >
                {product.inStock ? 'Ajouter au panier' : 'Indisponible'}
              </button>
              <Link to={`/produit/${product.slug}`} onClick={onClose} className="block text-center text-xs tracking-[0.14em] uppercase mt-4 border-b border-[#171310] w-fit mx-auto pb-0.5">
                Voir la fiche complète
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
