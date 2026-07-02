import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useToastStore } from '../store/useToastStore';

const schema = yup.object({
  email: yup.string().email('Email invalide').required("L'email est requis"),
  password: yup.string().min(6, '6 caractères minimum').required('Le mot de passe est requis'),
});
type FormData = yup.InferType<typeof schema>;

export default function Login() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: yupResolver(schema) });
  const login = useAuthStore((s) => s.login);
  const showToast = useToastStore((s) => s.show);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  async function onSubmit(data: FormData) {
    setLoading(true);
    const res = await login(data.email, data.password);
    setLoading(false);
    showToast(res.message, res.success ? 'success' : 'error');
    if (res.success) navigate('/compte');
  }

  return (
    <div className="pt-32 pb-24 container-nada max-w-md mx-auto">
      <p className="eyebrow text-center">Espace membre</p>
      <h1 className="font-display text-3xl text-center mt-3 mb-10">Connexion</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Email</label>
          <input {...register('email')} type="email" className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
          {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Mot de passe</label>
          <input {...register('password')} type="password" className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
          {errors.password && <p className="text-xs text-red-700 mt-1">{errors.password.message}</p>}
        </div>
        <div className="flex justify-end">
          <Link to="/mot-de-passe-oublie" className="text-xs text-[#6B6156] hover:text-[#C6A15B]">Mot de passe oublié ?</Link>
        </div>
        <button type="submit" disabled={loading} className="btn-noir w-full disabled:opacity-60">
          {loading ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>

      <p className="text-center text-sm text-[#6B6156] mt-8">
        Pas encore de compte ? <Link to="/inscription" className="text-[#171310] border-b border-[#C6A15B]">Créer un compte</Link>
      </p>
    </div>
  );
}
