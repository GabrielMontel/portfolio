import { User, Code, Layout, Target } from "lucide-react";

export default function Space() {
  return (
    <div className="md:col-span-12 md:row-span-4 panel-border p-8 md:p-12 flex flex-col justify-between h-full bg-white/70 text-neutral-900">
      {/* SECTION HAUTE : Entête et Grosse Bio */}
      <div className="max-w-4xl space-y-8">
        <div className="flex items-center gap-3">
          <User size={14} className="text-neutral-500" />
          <span className="tech-label text-neutral-500">Présentation // Gabriel Montel</span>
        </div>
        
        <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none text-neutral-950">
          Développeur Web Front-End.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {/* Grosse colonne de texte principal */}
          <div className="md:col-span-2 space-y-4 text-sm md:text-base text-neutral-600 leading-relaxed">
            <p>
              Je suis en deuxième année de BUT MMI à l'IUT de Dijon. Je me suis spécialisé dans le
              développement front-end et la conception d'interfaces : j'aime partir d'une maquette et en
              faire un site rapide, propre et agréable à utiliser.
            </p>
            <p>
              Pendant mon stage chez H-A-Valeur, j'ai refait de A à Z le site vitrine de l'entreprise en PHP
              (architecture MVC, base MySQL, SEO). En projet tuteuré, j'ai développé avec React
              l'application du Ciné-Club du département MMI, avec vote des films et réservation des séances.
            </p>
            <p>
              En ce moment, j'approfondis React et Three.js. Je cherche un stage de 8 semaines à partir de
              janvier 2027.
            </p>
          </div>

          {/* Colonne latérale focus technique */}
          <div className="border-l border-black/10 pl-6 space-y-4">
            <div>
              <div className="flex items-center gap-2 text-neutral-500 mb-1">
                <Code size={12} />
                <span className="text-[10px] uppercase tracking-widest font-bold">Langages préférés</span>
              </div>
              <p className="text-xs font-mono text-neutral-900 font-semibold">HTML, CSS, Tailwind CSS, React.js</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-neutral-500 mb-1">
                <Layout size={12} />
                <span className="text-[10px] uppercase tracking-widest font-bold">Philosophie</span>
              </div>
              <p className="text-xs font-mono text-neutral-900 font-semibold">Design épuré, Performance, Clean Code</p>
            </div>
            <div>
              <div className="flex items-center gap-2 text-neutral-500 mb-1">
                <Target size={12} />
                <span className="text-[10px] uppercase tracking-widest font-bold">Focus Actuel</span>
              </div>
              <p className="text-xs font-mono text-neutral-900 font-semibold">React.js / Three.js</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* SECTION BASSE : Les Métadonnées du Parcours */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 border-t border-black/10 pt-8 mt-12">
        <div>
          <span className="tech-label text-neutral-400">01 / Parcours</span>
          <p className="text-xs text-neutral-950 uppercase font-bold mt-2">BUT MMI — 2ème année</p>
          <span className="text-[10px] text-neutral-500 font-mono">IUT Université de Bourgogne</span>
        </div>
        <div>
          <span className="tech-label text-neutral-400">02 / Spécialisation</span>
          <p className="text-xs text-neutral-950 uppercase font-bold mt-2">Développement Web & Design Interactif</p>
          <span className="text-[10px] text-neutral-500 font-mono">Front-End & Architecture Back</span>
        </div>
        <div>
          <span className="tech-label text-neutral-400">03 / Disponibilité</span>
          <p className="text-xs text-neutral-950 uppercase font-bold mt-2">Rythme de stage</p>
          <span className="text-[10px] text-neutral-500 font-mono">Dès Janvier 2027 (8 semaines)</span>
        </div>
        <div>
          <span className="tech-label text-neutral-400">04 / Status</span>
          <p className="text-xs text-emerald-600 uppercase font-bold mt-2 animate-pulse">En recherche active de stage</p>
          <span className="text-[10px] text-neutral-500 font-mono">[Open to work]</span>
        </div>
      </div>
    </div>
  );
}