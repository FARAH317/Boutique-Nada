import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { products } from '../lib/mockData';
import ProductCard from '../components/ui/ProductCard';
import QuickViewModal from '../components/ui/QuickViewModal';
import StarRating from '../components/ui/StarRating';
import type { Product } from '../lib/types';
import heroImage from '../assets/products/caftan-ivoire-perles.jpg';
import editorialImage from '../assets/products/caftan-emeraude.jpg';
import editorial2 from '../assets/products/caftan-terracotta-or.jpg';

const testimonials = [
  { name: 'Nawel R.', city: 'Alger', rating: 5, comment: "Un caftan somptueux, digne d'un mariage royal. La broderie main est d'une finesse rare." },
  { name: 'Fatima Z.', city: 'Oran', rating: 5, comment: 'Nada Boutique incarne le vrai luxe oriental. Chaque détail est pensé avec soin.' },
  { name: 'Meriem K.', city: 'Constantine', rating: 5, comment: "J'ai reçu des dizaines de compliments. Une pièce qui traverse les générations." },
  { name: 'Sabrina B.', city: 'Tlemcen', rating: 4, comment: 'Qualité exceptionnelle, livraison soignée. Je recommande sans hésiter.' },
];

function GoldParticles() {
  const particles = Array.from({ length: 18 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-[#E4C989]"
          style={{
            width: 2 + (i % 3),
            height: 2 + (i % 3),
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.15, 0.8, 0.15],
          }}
          transition={{
            duration: 4 + (i % 5),
            repeat: Infinity,
            delay: i * 0.3,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    function onScroll() {
      if (!ref.current) return;
      setOffset(window.scrollY * 0.32);
    }
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={ref} className="relative h-screen min-h-[640px] w-full overflow-hidden bg-[#171310]">
      <div className="absolute inset-0 will-change-transform" style={{ transform: `translateY(${offset}px) scale(1.15)` }}>
        <img src={heroImage} alt="Caftan de haute couture Nada Boutique" className="w-full h-full object-cover opacity-80" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
      <GoldParticles />

      <div className="relative h-full container-nada flex flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="eyebrow text-[#E4C989] mb-6"
        >
          Haute Couture Orientale
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, delay: 0.25 }}
          className="font-display text-white text-5xl sm:text-6xl lg:text-8xl leading-[1.02] gold-line"
        >
          Nada Boutique
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="font-serif italic text-white/85 text-xl sm:text-2xl mt-10 max-w-lg font-light"
        >
          L'art du caftan, entre héritage et splendeur.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-4 mt-12"
        >
          <Link to="/catalogue" className="btn-or-solid">Découvrir</Link>
          <Link to="/catalogue?filtre=nouveautes" className="btn-or">Commander</Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 w-px h-14 bg-white/40 overflow-hidden"
      >
        <motion.div
          animate={{ y: ['-100%', '100%'] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-full h-1/2 bg-[#C6A15B]"
        />
      </motion.div>
    </section>
  );
}

export default function Home() {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const featured = products.filter((p) => p.isNew).slice(0, 8);
  const promo = products.filter((p) => p.isPromo).slice(0, 4);

  return (
    <div>
      <Hero />

      {/* Bande signature */}
      <section className="bg-[#F3E9D8] py-4 border-y border-[#E5DDCB]">
        <div className="container-nada flex flex-wrap items-center justify-center gap-x-12 gap-y-2 text-[11px] tracking-[0.22em] uppercase text-[#6B6156]">
          <span>Broderies cousues main</span>
          <span className="hidden sm:inline text-[#C6A15B]">•</span>
          <span>Tissus premium</span>
          <span className="hidden sm:inline text-[#C6A15B]">•</span>
          <span>Livraison dans les 58 wilayas</span>
          <span className="hidden sm:inline text-[#C6A15B]">•</span>
          <span>Pièces exclusives</span>
        </div>
      </section>

      {/* Nouveautés */}
      <section className="py-24">
        <div className="container-nada">
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="eyebrow">Fraîchement dévoilé</p>
              <h2 className="font-display text-3xl sm:text-4xl mt-3">Nouveautés</h2>
            </div>
            <Link to="/catalogue?filtre=nouveautes" className="hidden sm:block text-xs tracking-[0.18em] uppercase border-b border-[#171310] pb-1">
              Tout voir
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        </div>
      </section>

      {/* Bande éditoriale — arches et lumière dorée */}
      <section className="relative h-[65vh] min-h-[460px] overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-1 sm:grid-cols-2">
          <img src={editorialImage} alt="Caftan Nada Boutique, mise en scène éditoriale" loading="lazy" className="w-full h-full object-cover" />
          <img src={editorial2} alt="Détail broderie caftan Nada Boutique" loading="lazy" className="w-full h-full object-cover hidden sm:block" />
        </div>
        <div className="absolute inset-0 bg-black/35 flex items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl px-6"
          >
            <p className="eyebrow text-[#E4C989]">L'art de la broderie</p>
            <h2 className="font-display text-3xl sm:text-4xl text-white mt-3">
              Chaque caftan raconte l'histoire d'un savoir-faire séculaire.
            </h2>
            <Link to="/lookbook" className="btn-or inline-block mt-8">Voir le lookbook</Link>
          </motion.div>
        </div>
      </section>

      {/* Promotions */}
      {promo.length > 0 && (
        <section className="py-24">
          <div className="container-nada">
            <div className="flex items-end justify-between mb-14">
              <div>
                <p className="eyebrow">Offres exclusives</p>
                <h2 className="font-display text-3xl sm:text-4xl mt-3">Promotions</h2>
              </div>
              <Link to="/catalogue?filtre=promotions" className="hidden sm:block text-xs tracking-[0.18em] uppercase border-b border-[#171310] pb-1">
                Tout voir
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
              {promo.map((p) => (
                <ProductCard key={p.id} product={p} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Avis clients */}
      <section className="bg-[#171310] py-24">
        <div className="container-nada">
          <p className="eyebrow text-center text-[#C6A15B]">Ce qu'elles en disent</p>
          <h2 className="font-display text-3xl sm:text-4xl text-white text-center mt-3 mb-14">Avis clients</h2>
          <Swiper
            modules={[Autoplay, Pagination]}
            slidesPerView={1}
            spaceBetween={24}
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.name}>
                <div className="bg-[#211B14] border border-[#3A342A] p-8 h-full">
                  <StarRating rating={t.rating} />
                  <p className="font-serif italic text-[#E5DDCB] text-lg leading-relaxed mt-4">"{t.comment}"</p>
                  <p className="text-sm text-[#C6A15B] mt-6">{t.name} — {t.city}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
