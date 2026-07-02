import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { forwardRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useCartStore, getCartSubtotal } from '../store/useCartStore';
import { products } from '../lib/mockData';
import { useToastStore } from '../store/useToastStore';

const wilayas = ['Tlemcen', 'Oran', 'Alger', 'Constantine', 'Annaba', 'Sidi Bel Abbès', 'Mostaganem', 'Béchar'];

const schema = yup.object({
  firstName: yup.string().required('Le prénom est requis'),
  lastName: yup.string().required('Le nom est requis'),
  phone: yup.string().required('Le téléphone est requis').matches(/^0[5-7][0-9]{8}$/, 'Numéro algérien invalide (ex : 0550123456)'),
  email: yup.string().email('Email invalide').required("L'email est requis"),
  address: yup.string().required("L'adresse est requise"),
  wilaya: yup.string().required('La wilaya est requise'),
  commune: yup.string().required('La commune est requise'),
  postalCode: yup.string().required('Le code postal est requis').matches(/^[0-9]{5}$/, 'Code postal à 5 chiffres'),
});
type FormData = yup.InferType<typeof schema>;

const steps = ['Adresse', 'Livraison', 'Confirmation'];

const Field = forwardRef<HTMLInputElement, { label: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>>(
  ({ label, error, ...rest }, ref) => (
    <div>
      <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">{label}</label>
      <input ref={ref} {...rest} className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
      {error && <p className="text-xs text-red-700 mt-1">{error}</p>}
    </div>
  )
);
Field.displayName = 'Field';

export default function Checkout() {
  const { items, clearCart, promoCode } = useCartStore();
  const showToast = useToastStore((s) => s.show);
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [shippingOption, setShippingOption] = useState<'domicile' | 'point-relais'>('domicile');
  const [submitting, setSubmitting] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');

  const { register, handleSubmit, trigger, formState: { errors } } = useForm<FormData>({ resolver: yupResolver(schema) });

  const subtotal = getCartSubtotal(items);
  const discount = promoCode ? Math.round(subtotal * 0.1) : 0;
  const shipping = shippingOption === 'domicile' ? 800 : 500;
  const total = subtotal - discount + shipping;

  async function goNext() {
    if (step === 0) {
      const valid = await trigger();
      if (!valid) return;
    }
    setStep((s) => Math.min(s + 1, steps.length - 1));
  }

  async function handleConfirm() {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    setSubmitting(false);
    setOrderNumber(`NADA-${Date.now().toString().slice(-8)}`);
    setStep(2);
    clearCart();
    showToast('Commande confirmée ! Merci pour votre confiance.');
  }

  if (items.length === 0 && step !== 2) {
    return (
      <div className="pt-40 pb-32 container-nada text-center">
        <p className="font-display text-3xl mb-4">Votre panier est vide</p>
        <p className="text-sm text-[#6B6156]">Ajoutez des articles avant de passer commande.</p>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 container-nada max-w-4xl mx-auto">
      <h1 className="font-display text-4xl mb-12 text-center">Finaliser la commande</h1>

      {/* Stepper */}
      <div className="flex items-center justify-center mb-16">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-xs border transition-colors ${
                  i < step ? 'bg-[#171310] text-white border-[#171310]' :
                  i === step ? 'border-[#C6A15B] text-[#C6A15B]' : 'border-[#E5DDCB] text-[#B8AD97]'
                }`}
              >
                {i < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-[10px] tracking-[0.14em] uppercase mt-2 ${i <= step ? 'text-[#171310]' : 'text-[#B8AD97]'}`}>{label}</span>
            </div>
            {i < steps.length - 1 && <div className={`w-12 sm:w-20 h-px mx-2 mb-5 ${i < step ? 'bg-[#171310]' : 'bg-[#E5DDCB]'}`} />}
          </div>
        ))}
      </div>

      {step === 0 && (
        <form className="space-y-8 max-w-xl mx-auto">
          <div>
            <h2 className="font-display text-xl mb-5">Coordonnées</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <Field label="Nom" error={errors.lastName?.message} {...register('lastName')} />
              <Field label="Prénom" error={errors.firstName?.message} {...register('firstName')} />
              <Field label="Téléphone" error={errors.phone?.message} {...register('phone')} placeholder="0550123456" />
              <Field label="Email" type="email" error={errors.email?.message} {...register('email')} />
            </div>
          </div>
          <div>
            <h2 className="font-display text-xl mb-5">Adresse de livraison</h2>
            <div className="space-y-5">
              <Field label="Adresse" error={errors.address?.message} {...register('address')} />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Wilaya</label>
                  <select {...register('wilaya')} className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent">
                    <option value="">Sélectionner</option>
                    {wilayas.map((w) => <option key={w} value={w}>{w}</option>)}
                  </select>
                  {errors.wilaya && <p className="text-xs text-red-700 mt-1">{errors.wilaya.message}</p>}
                </div>
                <Field label="Commune" error={errors.commune?.message} {...register('commune')} />
                <Field label="Code postal" error={errors.postalCode?.message} {...register('postalCode')} placeholder="13000" />
              </div>
            </div>
          </div>
          <button type="button" onClick={goNext} className="btn-noir w-full">Continuer vers la livraison</button>
        </form>
      )}

      {step === 1 && (
        <div className="max-w-xl mx-auto space-y-8">
          <div>
            <h2 className="font-display text-xl mb-5">Mode de livraison</h2>
            <div className="space-y-6">
              {[
                { id: 'domicile', label: 'Livraison à domicile', desc: 'Sous 3 à 5 jours ouvrés', price: 800 },
                { id: 'point-relais', label: 'Point relais', desc: 'Sous 2 à 4 jours ouvrés', price: 500 },
              ].map((opt) => (
                <label key={opt.id} className="flex items-center justify-between border border-[#E5DDCB] px-5 py-4 cursor-pointer has-[:checked]:border-[#C6A15B]">
                  <span className="flex items-center gap-4">
                    <input type="radio" name="shipping" checked={shippingOption === opt.id} onChange={() => setShippingOption(opt.id as 'domicile' | 'point-relais')} className="accent-[#C6A15B]" />
                    <span>
                      <span className="block text-sm">{opt.label}</span>
                      <span className="block text-xs text-[#6B6156]">{opt.desc}</span>
                    </span>
                  </span>
                  <span className="text-sm text-[#6B6156]">{opt.price} DA</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-[#F3E9D8] p-6">
            <h3 className="font-display text-lg mb-4">Récapitulatif</h3>
            {items.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <div key={`${item.productId}-${item.size}-${item.color}`} className="flex justify-between text-sm mb-2">
                  <span className="text-[#6B6156]">{product.name} × {item.quantity}</span>
                  <span>{(product.price * item.quantity).toLocaleString('fr-FR')} DA</span>
                </div>
              );
            })}
            <div className="border-t border-[#DED0B4] mt-3 pt-3 space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-[#6B6156]">Sous-total</span><span>{subtotal.toLocaleString('fr-FR')} DA</span></div>
              {discount > 0 && <div className="flex justify-between text-[#C6A15B]"><span>Réduction</span><span>-{discount.toLocaleString('fr-FR')} DA</span></div>}
              <div className="flex justify-between"><span className="text-[#6B6156]">Livraison</span><span>{shipping.toLocaleString('fr-FR')} DA</span></div>
              <div className="flex justify-between text-base pt-2 border-t border-[#DED0B4]"><span>Total</span><span>{total.toLocaleString('fr-FR')} DA</span></div>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setStep(0)} className="text-xs tracking-[0.16em] uppercase text-[#6B6156] px-6 py-4">Retour</button>
            <button onClick={handleSubmit(handleConfirm)} disabled={submitting} className="btn-noir flex-1 disabled:opacity-60">
              {submitting ? 'Validation en cours...' : 'Confirmer la commande'}
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="max-w-md mx-auto text-center py-10">
          <div className="w-16 h-16 rounded-full bg-[#171310] flex items-center justify-center mx-auto mb-6">
            <Check size={26} className="text-[#C6A15B]" />
          </div>
          <h2 className="font-display text-2xl mb-3">Merci pour votre commande</h2>
          <p className="text-sm text-[#6B6156] mb-2">Votre numéro de commande :</p>
          <p className="text-lg tracking-[0.1em] mb-8">{orderNumber}</p>
          <p className="text-sm text-[#6B6156] mb-8">
            Un email de confirmation vous sera envoyé. Notre équipe vous contactera pour organiser la livraison et le paiement.
          </p>
          <button onClick={() => navigate('/')} className="btn-noir">Retour à l'accueil</button>
        </div>
      )}
    </div>
  );
}