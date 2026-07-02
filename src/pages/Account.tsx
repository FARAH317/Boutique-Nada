import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { Bell, LogOut, MapPin, Package, Plus, Trash2 } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';

type Tab = 'commandes' | 'adresses' | 'notifications';

const statusColors: Record<string, string> = {
  'Livrée': 'text-green-700 bg-green-50',
  'Expédiée': 'text-[#9C7B3D] bg-[#F3E9D8]',
  'En préparation': 'text-[#6B6156] bg-[#F3F0E8]',
  'Annulée': 'text-red-700 bg-red-50',
};

export default function Account() {
  const { user, isAuthenticated, orders, addresses, addAddress, removeAddress, logout } = useAuthStore();
  const showToast = useToastStore((s) => s.show);
  const [tab, setTab] = useState<Tab>('commandes');
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [form, setForm] = useState({ label: '', fullName: '', phone: '', wilaya: '', commune: '', postalCode: '', street: '' });

  if (!isAuthenticated || !user) {
    return <Navigate to="/connexion" replace />;
  }

  function handleAddAddress(e: React.FormEvent) {
    e.preventDefault();
    addAddress(form);
    setForm({ label: '', fullName: '', phone: '', wilaya: '', commune: '', postalCode: '', street: '' });
    setShowAddressForm(false);
    showToast('Adresse ajoutée');
  }

  return (
    <div className="pt-32 pb-24 container-nada">
      <div className="flex items-center justify-between mb-12">
        <div>
          <p className="eyebrow">Espace membre</p>
          <h1 className="font-display text-4xl mt-3">Bonjour, {user.firstName}</h1>
        </div>
        <button onClick={logout} className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#6B6156] hover:text-[#171310]">
          <LogOut size={14} /> Déconnexion
        </button>
      </div>

      <div className="flex gap-8 border-b border-[#E5DDCB] mb-10 overflow-x-auto">
        {[
          { id: 'commandes', label: 'Commandes', icon: Package },
          { id: 'adresses', label: 'Adresses', icon: MapPin },
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as Tab)}
            className={`flex items-center gap-2 pb-4 text-xs tracking-[0.16em] uppercase whitespace-nowrap border-b-2 transition-colors ${
              tab === t.id ? 'border-[#C6A15B] text-[#171310]' : 'border-transparent text-[#B8AD97]'
            }`}
          >
            <t.icon size={14} /> {t.label}
          </button>
        ))}
      </div>

      {tab === 'commandes' && (
        <div className="space-y-4 max-w-3xl">
          {orders.length === 0 ? (
            <p className="text-sm text-[#6B6156]">Aucune commande pour le moment.</p>
          ) : (
            orders.map((order) => (
              <div key={order.id} className="border border-[#E5DDCB] p-5">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-sm">{order.id}</p>
                    <p className="text-xs text-[#6B6156] mt-1">{new Date(order.date).toLocaleDateString('fr-FR')}</p>
                  </div>
                  <span className={`text-xs px-2.5 py-1 rounded-full ${statusColors[order.status]}`}>{order.status}</span>
                </div>
                {order.items.map((it) => (
                  <p key={it.productId} className="text-sm text-[#6B6156]">{it.name} × {it.quantity}</p>
                ))}
                <p className="text-sm mt-3 pt-3 border-t border-[#F0EAD9]">Total : {order.total.toLocaleString('fr-FR')} DA</p>
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'adresses' && (
        <div className="max-w-2xl">
          <div className="space-y-4 mb-6">
            {addresses.map((addr) => (
              <div key={addr.id} className="border border-[#E5DDCB] p-5 flex justify-between items-start">
                <div>
                  <p className="text-sm font-medium">{addr.label || 'Adresse'}</p>
                  <p className="text-sm text-[#6B6156] mt-1">{addr.fullName} · {addr.phone}</p>
                  <p className="text-sm text-[#6B6156]">{addr.street}, {addr.commune}, {addr.wilaya} {addr.postalCode}</p>
                </div>
                <button onClick={() => removeAddress(addr.id)} aria-label="Supprimer l'adresse" className="text-[#B8AD97] hover:text-[#171310]">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            {addresses.length === 0 && <p className="text-sm text-[#6B6156]">Aucune adresse enregistrée.</p>}
          </div>

          {showAddressForm ? (
            <form onSubmit={handleAddAddress} className="border border-[#E5DDCB] p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input required placeholder="Libellé (ex : Maison)" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="border border-[#E5DDCB] px-3 py-2 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
                <input required placeholder="Nom complet" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="border border-[#E5DDCB] px-3 py-2 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
                <input required placeholder="Téléphone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border border-[#E5DDCB] px-3 py-2 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
                <input required placeholder="Wilaya" value={form.wilaya} onChange={(e) => setForm({ ...form, wilaya: e.target.value })} className="border border-[#E5DDCB] px-3 py-2 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
                <input required placeholder="Commune" value={form.commune} onChange={(e) => setForm({ ...form, commune: e.target.value })} className="border border-[#E5DDCB] px-3 py-2 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
                <input required placeholder="Code postal" value={form.postalCode} onChange={(e) => setForm({ ...form, postalCode: e.target.value })} className="border border-[#E5DDCB] px-3 py-2 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
              </div>
              <input required placeholder="Adresse complète" value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} className="w-full border border-[#E5DDCB] px-3 py-2 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
              <div className="flex gap-3">
                <button type="submit" className="btn-noir">Enregistrer</button>
                <button type="button" onClick={() => setShowAddressForm(false)} className="text-xs tracking-[0.16em] uppercase text-[#6B6156]">Annuler</button>
              </div>
            </form>
          ) : (
            <button onClick={() => setShowAddressForm(true)} className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase border border-[#171310] px-4 py-2.5">
              <Plus size={14} /> Ajouter une adresse
            </button>
          )}
        </div>
      )}

      {tab === 'notifications' && (
        <div className="max-w-2xl space-y-4">
          <div className="border border-[#E5DDCB] p-5">
            <p className="text-sm">Votre commande NADA-20260610-002 a été expédiée.</p>
            <p className="text-xs text-[#B8AD97] mt-1">Il y a 2 jours</p>
          </div>
          <div className="border border-[#E5DDCB] p-5">
            <p className="text-sm">-10% sur la nouvelle collection cette semaine avec le code NADA10.</p>
            <p className="text-xs text-[#B8AD97] mt-1">Il y a 5 jours</p>
          </div>
          <div className="border border-[#E5DDCB] p-5">
            <p className="text-sm">Bienvenue chez Nada Boutique ! Profitez de -10% avec le code BIENVENUE.</p>
            <p className="text-xs text-[#B8AD97] mt-1">Il y a 1 semaine</p>
          </div>
        </div>
      )}

      <p className="text-xs text-[#B8AD97] mt-12">
        Besoin d'aide ? <Link to="/contact" className="underline">Contactez-nous</Link>
      </p>
    </div>
  );
}
