import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useCartStore, getCartSubtotal } from '../store/useCartStore';
import { products } from '../lib/mockData';
import { useToastStore } from '../store/useToastStore';

function formatPrice(price: number) {
  return `${price.toLocaleString('fr-FR')} DA`;
}

const SHIPPING_COST = 800;

export default function Cart() {
  const { items, removeItem, updateQuantity, promoCode, applyPromoCode, removePromoCode } = useCartStore();
  const showToast = useToastStore((s) => s.show);
  const navigate = useNavigate();
  const [promoInput, setPromoInput] = useState('');

  const subtotal = getCartSubtotal(items);
  const discount = promoCode ? Math.round(subtotal * 0.1) : 0;
  const shipping = items.length > 0 ? SHIPPING_COST : 0;
  const total = subtotal - discount + shipping;

  function handlePromo() {
    if (!promoInput) return;
    const ok = applyPromoCode(promoInput);
    showToast(ok ? 'Code promo appliqué : -10%' : 'Code promo invalide', ok ? 'success' : 'error');
    setPromoInput('');
  }

  if (items.length === 0) {
    return (
      <div className="pt-40 pb-32 container-nada text-center">
        <p className="font-display text-3xl mb-4">Votre panier est vide</p>
        <p className="text-sm text-[#6B6156] mb-8">Découvrez nos caftans d'exception et trouvez votre prochaine pièce signature.</p>
        <Link to="/catalogue" className="btn-noir inline-block">Voir le catalogue</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 container-nada">
      <h1 className="font-display text-4xl mb-12">Mon panier</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-14">
        <div className="space-y-6">
          {items.map((item) => {
            const product = products.find((p) => p.id === item.productId);
            if (!product) return null;
            return (
              <div key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-5 border-b border-[#E5DDCB] pb-6">
                <Link to={`/produit/${product.slug}`} className="w-24 sm:w-28 aspect-[3/4] bg-[#F3E9D8] shrink-0 overflow-hidden">
                  <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                </Link>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between gap-2">
                    <div>
                      <Link to={`/produit/${product.slug}`} className="font-display text-base">{product.name}</Link>
                      <p className="text-xs text-[#6B6156] mt-1">Taille {item.size} · {item.color}</p>
                    </div>
                    <button onClick={() => removeItem(item.productId, item.size, item.color)} aria-label="Supprimer l'article" className="text-[#B8AD97] hover:text-[#171310]">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-[#E5DDCB]">
                      <button onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)} className="p-2" aria-label="Diminuer"><Minus size={12} /></button>
                      <span className="w-8 text-center text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)} className="p-2" aria-label="Augmenter"><Plus size={12} /></button>
                    </div>
                    <span className="text-sm">{formatPrice(product.price * item.quantity)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-[#F3E9D8] p-7 h-fit">
          <h2 className="font-display text-xl mb-6">Résumé</h2>

          <div className="flex border-b border-[#DED0B4] mb-5">
            <input
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              placeholder="Code promo"
              className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-[#B8AD97]"
            />
            <button onClick={handlePromo} className="text-xs tracking-[0.16em] uppercase text-[#C6A15B] px-2">Appliquer</button>
          </div>
          {promoCode && (
            <div className="flex justify-between items-center text-xs text-[#C6A15B] mb-4">
              <span>Code « {promoCode} » appliqué</span>
              <button onClick={removePromoCode} className="underline">Retirer</button>
            </div>
          )}

          <div className="space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-[#6B6156]">Sous-total</span><span>{formatPrice(subtotal)}</span></div>
            {discount > 0 && <div className="flex justify-between text-[#C6A15B]"><span>Réduction</span><span>-{formatPrice(discount)}</span></div>}
            <div className="flex justify-between"><span className="text-[#6B6156]">Livraison</span><span>{formatPrice(shipping)}</span></div>
          </div>

          <div className="flex justify-between mt-5 pt-5 border-t border-[#DED0B4] text-base">
            <span>Total</span><span>{formatPrice(total)}</span>
          </div>

          <button onClick={() => navigate('/checkout')} className="btn-noir w-full mt-7">Commander</button>
        </div>
      </div>
    </div>
  );
}
