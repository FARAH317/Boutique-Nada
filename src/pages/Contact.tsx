import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FaWhatsapp, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { useToastStore } from '../store/useToastStore';

const schema = yup.object({
  name: yup.string().required('Le nom est requis'),
  email: yup.string().email('Email invalide').required("L'email est requis"),
  message: yup.string().min(10, '10 caractères minimum').required('Le message est requis'),
});
type FormData = yup.InferType<typeof schema>;

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({ resolver: yupResolver(schema) });
  const showToast = useToastStore((s) => s.show);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    showToast('Votre message a bien été envoyé. Nous vous répondrons rapidement.');
    reset();
  }

  return (
    <div className="pt-32 pb-24 container-nada">
      <p className="eyebrow">Une question ?</p>
      <h1 className="font-display text-4xl mt-3 mb-14">Contactez-nous</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-16">
        <div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Nom</label>
              <input {...register('name')} className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
              {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Email</label>
              <input {...register('email')} type="email" className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
              {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Message</label>
              <textarea {...register('message')} rows={5} className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] resize-none bg-transparent" />
              {errors.message && <p className="text-xs text-red-700 mt-1">{errors.message.message}</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-noir disabled:opacity-60">
              {loading ? 'Envoi...' : 'Envoyer le message'}
            </button>
          </form>

          <div className="mt-12 space-y-4">
            <div className="flex items-center gap-3 text-sm text-[#6B6156]"><Phone size={16} className="text-[#C6A15B]" /> +213 550 00 00 00</div>
            <div className="flex items-center gap-3 text-sm text-[#6B6156]"><Mail size={16} className="text-[#C6A15B]" /> contact@nada-boutique.dz</div>
            <div className="flex items-center gap-3 text-sm text-[#6B6156]"><MapPin size={16} className="text-[#C6A15B]" /> Tlemcen, Algérie</div>
          </div>

          <div className="flex items-center gap-4 mt-6">
            <a href="#" aria-label="WhatsApp" className="w-10 h-10 rounded-full border border-[#E5DDCB] flex items-center justify-center hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"><FaWhatsapp size={17} /></a>
            <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-full border border-[#E5DDCB] flex items-center justify-center hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"><FaFacebookF size={15} /></a>
            <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-full border border-[#E5DDCB] flex items-center justify-center hover:border-[#C6A15B] hover:text-[#C6A15B] transition-colors"><FaInstagram size={16} /></a>
          </div>
        </div>

        <div className="bg-[#F3E9D8] min-h-[420px]">
          <iframe
            title="Localisation Nada Boutique"
            src="https://www.google.com/maps?q=Tlemcen,Algeria&output=embed"
            className="w-full h-full min-h-[420px] border-0"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}
