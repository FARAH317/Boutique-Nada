import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { useState } from 'react';
import { useToastStore } from '../../store/useToastStore';

export default function Footer() {
  const [email, setEmail] = useState('');
  const showToast = useToastStore((s) => s.show);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    showToast('Merci ! Vous êtes inscrite à la newsletter Nada Boutique.');
    setEmail('');
  }

  return (
    <footer className="bg-[#171310] text-[#E5DDCB]">
      <div className="container-nada py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <p className="font-display text-xl tracking-[0.22em]">
            NADA <span className="text-[#C6A15B]">Boutique</span>
          </p>
          <p className="text-sm text-[#9A9082] mt-4 leading-relaxed">
            Maison spécialisée exclusivement dans le caftan de haute couture. Chaque pièce est une
            ode à l'artisanat oriental, pensée pour les femmes qui célèbrent l'exception.
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="hover:text-[#C6A15B] transition-colors"><FaInstagram size={17} /></a>
            <a href="#" aria-label="Facebook" className="hover:text-[#C6A15B] transition-colors"><FaFacebookF size={16} /></a>
            <a href="#" aria-label="TikTok" className="hover:text-[#C6A15B] transition-colors"><FaTiktok size={16} /></a>
            <a href="#" aria-label="WhatsApp" className="hover:text-[#C6A15B] transition-colors"><FaWhatsapp size={18} /></a>
          </div>
        </div>

        <div>
          <p className="eyebrow mb-5 text-[#C6A15B]">Liens rapides</p>
          <ul className="space-y-3 text-sm text-[#C9BFA8]">
            <li><Link to="/catalogue" className="hover:text-white">Catalogue</Link></li>
            <li><Link to="/lookbook" className="hover:text-white">Lookbook</Link></li>
            <li><Link to="/a-propos" className="hover:text-white">À propos</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link to="/compte" className="hover:text-white">Mon compte</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5 text-[#C6A15B]">Informations</p>
          <ul className="space-y-3 text-sm text-[#C9BFA8]">
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            <li><Link to="/conditions" className="hover:text-white">Conditions générales</Link></li>
            <li><Link to="/confidentialite" className="hover:text-white">Politique de confidentialité</Link></li>
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5 text-[#C6A15B]">Newsletter</p>
          <p className="text-sm text-[#9A9082] mb-4">Recevez nos nouvelles collections en avant-première.</p>
          <form onSubmit={handleSubscribe} className="flex border-b border-[#3A342A] focus-within:border-[#C6A15B]">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre email"
              className="bg-transparent flex-1 py-2 text-sm outline-none placeholder:text-[#6B6156]"
            />
            <button type="submit" className="text-[11px] tracking-[0.16em] uppercase text-[#C6A15B] px-2">OK</button>
          </form>
        </div>
      </div>

      <div className="border-t border-[#2A251E] py-6">
        <p className="text-center text-xs text-[#7A7062]">
          © {new Date().getFullYear()} Nada Boutique — Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
