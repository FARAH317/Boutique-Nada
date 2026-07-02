import { Link } from 'react-router-dom';
import { useWishlistStore } from '../store/useWishlistStore';
import { products } from '../lib/mockData';
import ProductCard from '../components/ui/ProductCard';

export default function Wishlist() {
  const productIds = useWishlistStore((s) => s.productIds);
  const items = products.filter((p) => productIds.includes(p.id));

  return (
    <div className="pt-32 pb-24 container-nada">
      <p className="eyebrow">Vos pièces d'exception</p>
      <h1 className="font-display text-4xl mt-3 mb-12">Mes favoris</h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-sm text-[#6B6156] mb-8">Vous n'avez pas encore ajouté de favoris.</p>
          <Link to="/catalogue" className="btn-noir inline-block">Découvrir le catalogue</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {items.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
}
