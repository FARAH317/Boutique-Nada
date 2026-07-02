import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';

const schema = yup.object({
  firstName: yup.string().required('Le prénom est requis'),
  lastName: yup.string().required('Le nom est requis'),
  email: yup.string().email('Email invalide').required("L'email est requis"),
  phone: yup.string().matches(/^0[5-7][0-9]{8}$/, 'Numéro algérien invalide').required('Le téléphone est requis'),
  password: yup.string().min(6, '6 caractères minimum').required('Le mot de passe est requis'),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'Les mots de passe ne correspondent pas').required('Confirmation requise'),
});
type FormData = yup.InferType<typeof schema>;

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: yupResolver(schema) });
  const registerUser = useAuthStore((s) => s.register);
  const showToast = useToastStore((s) => s.show);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function onSubmit(data: FormData) {
    setLoading(true);
    const res = await registerUser(data);
    setLoading(false);
    showToast(res.message, res.success ? 'success' : 'error');
    if (res.success) navigate('/compte');
  }

  return (
    <div className="pt-32 pb-24 container-nada max-w-md mx-auto">
      <p className="eyebrow text-center">Espace membre</p>
      <h1 className="font-display text-3xl text-center mt-3 mb-10">Créer un compte</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Prénom</label>
            <input {...register('firstName')} className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
            {errors.firstName && <p className="text-xs text-red-700 mt-1">{errors.firstName.message}</p>}
          </div>
          <div>
            <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Nom</label>
            <input {...register('lastName')} className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
            {errors.lastName && <p className="text-xs text-red-700 mt-1">{errors.lastName.message}</p>}
          </div>
        </div>
        <div>
          <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Email</label>
          <input {...register('email')} type="email" className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
          {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Téléphone</label>
          <input {...register('phone')} placeholder="0550123456" className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
          {errors.phone && <p className="text-xs text-red-700 mt-1">{errors.phone.message}</p>}
        </div>
        <div>
          <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Mot de passe</label>
          <input {...register('password')} type="password" className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
          {errors.password && <p className="text-xs text-red-700 mt-1">{errors.password.message}</p>}
        </div>
        <div>
          <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Confirmer le mot de passe</label>
          <input {...register('confirmPassword')} type="password" className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
          {errors.confirmPassword && <p className="text-xs text-red-700 mt-1">{errors.confirmPassword.message}</p>}
        </div>
        <button type="submit" disabled={loading} className="btn-noir w-full disabled:opacity-60">
          {loading ? 'Création...' : 'Créer mon compte'}
        </button>
      </form>

      <p className="text-center text-sm text-[#6B6156] mt-8">
        Déjà un compte ? <Link to="/connexion" className="text-[#171310] border-b border-[#C6A15B]">Se connecter</Link>
      </p>
    </div>
  );
}
