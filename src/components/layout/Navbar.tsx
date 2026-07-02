import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCartStore } from '../../store/useCartStore';
import { useWishlistStore } from '../../store/useWishlistStore';
import { products } from '../../lib/mockData';

const navLinks = [
  { label: 'Accueil', to: '/' },
  { label: 'Catalogue', to: '/catalogue' },
  { label: 'Nouveautés', to: '/catalogue?filtre=nouveautes' },
  { label: 'Promotions', to: '/catalogue?filtre=promotions' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const wishlistCount = useWishlistStore((s) => s.productIds.length);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const results = query.length > 1
    ? products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : [];

  const textColor = scrolled ? 'text-[#171310]' : 'text-white';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav shadow-[0_1px_0_#EAE1CC] py-3' : 'bg-transparent py-7'
      }`}
    >
      <div className="container-nada flex items-center justify-between">
        <button className="lg:hidden" onClick={() => setMobileOpen(true)} aria-label="Ouvrir le menu">
          <Menu size={22} className={textColor} />
        </button>

        <Link to="/" className="font-display text-xl lg:text-[1.7rem] tracking-[0.22em]">
          <span className={textColor}>NADA</span>{' '}
          <span className="text-[#C6A15B]">Boutique</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              className={({ isActive }) =>
                `text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 ${textColor} ${
                  isActive ? 'text-[#C6A15B]' : 'hover:text-[#C6A15B]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={() => setSearchOpen(true)} aria-label="Rechercher">
            <Search size={18} className={textColor} />
          </button>
          <Link to="/favoris" aria-label="Favoris" className="relative">
            <Heart size={18} className={textColor} />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#C6A15B] text-[#171310] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-semibold">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link to="/compte" aria-label="Mon compte" className="hidden sm:block">
            <User size={18} className={textColor} />
          </Link>
          <Link to="/panier" aria-label="Panier" className="relative">
            <ShoppingBag size={18} className={textColor} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#C6A15B] text-[#171310] text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-semibold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[60] flex items-start justify-center pt-28 px-6"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FFFEF9] w-full max-w-xl p-6"
            >
              <div className="flex items-center gap-3 border-b border-[#E5DDCB] pb-3">
                <Search size={18} className="text-[#6B6156]" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && query) {
                      navigate(`/catalogue?q=${encodeURIComponent(query)}`);
                      setSearchOpen(false);
                    }
                  }}
                  placeholder="Rechercher un caftan..."
                  className="flex-1 outline-none text-sm placeholder:text-[#B8AD97] bg-transparent"
                />
                <button onClick={() => setSearchOpen(false)} aria-label="Fermer la recherche">
                  <X size={18} />
                </button>
              </div>
              {results.length > 0 && (
                <div className="mt-4 space-y-3">
                  {results.map((r) => (
                    <Link
                      key={r.id}
                      to={`/produit/${r.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 hover:bg-[#F3E9D8] p-2 -mx-2"
                    >
                      <img src={r.images[0]} alt="" className="w-12 h-14 object-cover" />
                      <div>
                        <p className="text-sm">{r.name}</p>
                        <p className="text-xs text-[#6B6156]">{r.price.toLocaleString('fr-FR')} DA</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 z-[70] bg-[#FFFEF9] w-[82%] max-w-sm p-7"
          >
            <button onClick={() => setMobileOpen(false)} aria-label="Fermer le menu" className="mb-10">
              <X size={22} />
            </button>
            <nav className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm tracking-[0.16em] uppercase text-[#171310]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
