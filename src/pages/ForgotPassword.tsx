import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const schema = yup.object({ email: yup.string().email('Email invalide').required("L'email est requis") });
type FormData = yup.InferType<typeof schema>;

export default function ForgotPassword() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: yupResolver(schema) });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 700));
    setLoading(false);
    setSent(true);
  }

  return (
    <div className="pt-32 pb-24 container-nada max-w-md mx-auto">
      <p className="eyebrow text-center">Espace membre</p>
      <h1 className="font-display text-3xl text-center mt-3 mb-6">Mot de passe oublié</h1>

      {sent ? (
        <div className="text-center">
          <p className="text-sm text-[#6B6156] mb-8">Si un compte existe avec cette adresse, un lien de réinitialisation vient de lui être envoyé.</p>
          <Link to="/connexion" className="btn-noir inline-block">Retour à la connexion</Link>
        </div>
      ) : (
        <>
          <p className="text-sm text-[#6B6156] text-center mb-8">Indiquez votre email, nous vous enverrons un lien pour réinitialiser votre mot de passe.</p>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="text-xs tracking-[0.16em] uppercase text-[#6B6156] mb-2 block">Email</label>
              <input {...register('email')} type="email" className="w-full border border-[#E5DDCB] px-3 py-3 text-sm outline-none focus:border-[#C6A15B] bg-transparent" />
              {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email.message}</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-noir w-full disabled:opacity-60">
              {loading ? 'Envoi...' : 'Envoyer le lien'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
