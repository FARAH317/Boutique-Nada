import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="pt-40 pb-32 container-nada text-center min-h-[60vh] flex flex-col items-center justify-center">
      <p className="eyebrow">Erreur 404</p>
      <h1 className="font-display text-5xl mt-3 mb-6">Page introuvable</h1>
      <p className="text-sm text-[#6B6156] mb-8 max-w-sm">La page que vous cherchez n'existe pas ou a été déplacée.</p>
      <Link to="/" className="btn-noir inline-block">Retour à l'accueil</Link>
    </div>
  );
}
