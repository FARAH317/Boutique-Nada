export function FAQ() {
  const faqs = [
    { q: 'Quels sont les délais de livraison ?', a: 'Comptez 3 à 5 jours ouvrés pour une livraison à domicile, 2 à 4 jours pour un point relais.' },
    { q: 'Les caftans sont-ils faits sur mesure ?', a: 'Nos caftans sont disponibles du S au XXL. Un service sur-mesure est disponible sur demande via notre formulaire de contact.' },
    { q: 'Comment entretenir mon caftan ?', a: 'Le nettoyage à sec est recommandé pour préserver les broderies et le tissu satiné.' },
    { q: 'Puis-je retourner un article ?', a: 'Vous disposez de 7 jours après réception pour un échange, article non porté avec étiquette.' },
  ];
  return (
    <div className="pt-32 pb-24 container-nada max-w-2xl">
      <p className="eyebrow">Besoin d'aide</p>
      <h1 className="font-display text-4xl mt-3 mb-12">Questions fréquentes</h1>
      <div className="space-y-8">
        {faqs.map((f) => (
          <div key={f.q} className="border-b border-[#E5DDCB] pb-6">
            <p className="font-display text-lg mb-2">{f.q}</p>
            <p className="text-sm text-[#6B6156] leading-relaxed">{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Terms() {
  return (
    <div className="pt-32 pb-24 container-nada max-w-2xl">
      <p className="eyebrow">Informations légales</p>
      <h1 className="font-display text-4xl mt-3 mb-10">Conditions générales</h1>
      <div className="space-y-6 text-sm text-[#6B6156] leading-relaxed">
        <p>En passant commande sur Nada Boutique, vous acceptez les présentes conditions générales de vente, incluant nos modalités de livraison, de paiement et de retour.</p>
        <p>Les prix affichés sont en dinars algériens (DA), taxes comprises. Les frais de livraison sont précisés au moment du paiement.</p>
        <p>Nada Boutique se réserve le droit de modifier ses conditions générales à tout moment.</p>
      </div>
    </div>
  );
}

export function Privacy() {
  return (
    <div className="pt-32 pb-24 container-nada max-w-2xl">
      <p className="eyebrow">Informations légales</p>
      <h1 className="font-display text-4xl mt-3 mb-10">Politique de confidentialité</h1>
      <div className="space-y-6 text-sm text-[#6B6156] leading-relaxed">
        <p>Nada Boutique collecte uniquement les données nécessaires au traitement de vos commandes et à l'amélioration de votre expérience d'achat.</p>
        <p>Vos données personnelles ne sont jamais revendues à des tiers et sont conservées de manière sécurisée.</p>
        <p>Vous pouvez à tout moment demander l'accès, la rectification ou la suppression de vos données via notre formulaire de contact.</p>
      </div>
    </div>
  );
}
