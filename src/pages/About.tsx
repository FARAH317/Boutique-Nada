import { motion } from 'framer-motion';
import aboutImage from '../assets/products/caftan-gris-perle-or.jpg';

const values = [
  { title: 'Excellence', text: "Chaque caftan est confectionné avec des matières nobles et des broderies cousues à la main." },
  { title: 'Héritage', text: 'Un savoir-faire oriental transmis avec fierté, entre tradition marocaine et raffinement contemporain.' },
  { title: 'Exclusivité', text: 'Des pièces en édition limitée, pensées pour les femmes qui célèbrent chaque instant avec éclat.' },
];

export default function About() {
  return (
    <div>
      <section className="relative h-[55vh] min-h-[400px] overflow-hidden">
        <img src={aboutImage} alt="Atelier Nada Boutique" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50 flex items-center">
          <div className="container-nada text-center w-full">
            <p className="eyebrow text-[#E4C989]">Notre maison</p>
            <h1 className="font-display text-4xl sm:text-5xl text-white mt-3">L'histoire de Nada Boutique</h1>
          </div>
        </div>
      </section>

      <section className="container-nada py-24 max-w-2xl mx-auto text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-lg leading-relaxed text-[#171310] font-display"
        >
          Nada Boutique est une maison entièrement dédiée à l'art du caftan de haute couture.
        </motion.p>
        <p className="text-sm text-[#6B6156] leading-relaxed mt-6">
          Née d'une passion pour le patrimoine vestimentaire oriental, Nada Boutique ne propose qu'un
          seul type de pièce — le caftan — pour en faire l'objet d'une exigence absolue : broderies
          cousues main, tissus premium et finitions dignes des plus grandes maisons de couture.
        </p>
      </section>

      <section className="bg-[#F3E9D8] py-24">
        <div className="container-nada grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="eyebrow">Notre mission</p>
            <h2 className="font-display text-2xl mt-3 mb-3">Célébrer la femme dans toute sa splendeur</h2>
            <p className="text-sm text-[#6B6156] leading-relaxed">
              Offrir des caftans d'exception qui subliment chaque occasion — mariage, fiançailles,
              grandes cérémonies — avec un souci du détail inégalé.
            </p>
          </div>
          <div>
            <p className="eyebrow">Notre vision</p>
            <h2 className="font-display text-2xl mt-3 mb-3">Faire rayonner le caftan à travers le monde</h2>
            <p className="text-sm text-[#6B6156] leading-relaxed">
              Positionner le caftan oriental comme une pièce de haute couture reconnue et désirée,
              bien au-delà de ses terres d'origine.
            </p>
          </div>
        </div>
      </section>

      <section className="container-nada py-24">
        <p className="eyebrow text-center">Ce qui nous anime</p>
        <h2 className="font-display text-3xl text-center mt-3 mb-14">Nos valeurs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {values.map((v) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="text-center"
            >
              <h3 className="font-display text-xl text-[#C6A15B] mb-3">{v.title}</h3>
              <p className="text-sm text-[#6B6156] leading-relaxed">{v.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
