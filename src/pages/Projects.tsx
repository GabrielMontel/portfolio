import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2, Palette, ExternalLink, ArrowUpRight } from "lucide-react";

export default function Projects() {
  // Onglet actif : 'web' ou 'design'
  const [activeTab, setActiveTab] = useState<"web" | "design">("web");

  interface ProjectItem {
    slug: string;
    num: string;
    title: string;
    tech: string;
    desc: string;
    img: string;
    badge?: string;
  }

  const webProjects: ProjectItem[] = [
    { 
      slug: "site-vitrine",
      num: "01", 
      title: "Refonte site vitrine entreprise H-A-VALEUR", 
      tech: "PHP / MVC / MySQL", 
      badge: "Stage entreprise",
      desc: "Refonte intégrale de la plateforme d'entreprise : architecture MVC en PHP natif, catalogue dynamique, gestion des stocks et optimisation SEO.",
      img: "/hav-1.webp"
    },
    { 
      slug: "site-dune-2",
      num: "02", 
      title: "Site prototype film Dune 2", 
      tech: "JS Vanilla / Leaflet / AJAX", 
      badge: "Projet universitaire",
      desc: "Plateforme promotionnelle immersive avec cartographie interactive Leaflet (séances & cinémas), intégration vidéo plein écran et carrousels sur-mesure.",
      img: "/site-dune.webp"
    },
    { 
      slug: "site-cineclub", 
      num: "03", 
      title: "Site Ciné-Club du BUT MMI", 
      tech: "React / Material-UI / SPA", 
      badge: "Projet tuteuré",
      desc: "Application web communautaire pour les étudiants : système de vote interactif en temps réel, réservation en ligne des séances et back-office d'administration.",
      img: "/cine-club-1.webp" 
    },
  ];

  // Affiches réalisées sous Photoshop (toutes visibles sur la page détail "poster")
  const posters = [1, 2, 3, 4, 5, 6].map((n) => ({
    num: String(n).padStart(2, "0"),
    img: `/affiche_${n}.webp`,
  }));


  return (
    <div className="md:col-span-12 md:row-span-4 flex flex-col gap-6 h-full overflow-hidden">
      
      {/* SÉLECTEUR D'ONGLETS TECHNIQUE */}
      <div className="flex gap-4 p-2 bg-black/[0.04] border border-black/10 rounded-sm w-fit self-center md:self-start">
        <button
          onClick={() => setActiveTab("web")}
          className={`flex items-center gap-3 px-6 py-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all cursor-pointer rounded-sm ${
            activeTab === "web" ? "bg-neutral-950 text-white" : "text-neutral-500 hover:text-neutral-900"
          }`}
        >
          <Code2 size={12} /> Code & Web Design
        </button>
        <button
          onClick={() => setActiveTab("design")}
          className={`flex items-center gap-3 px-6 py-2 text-[10px] font-black uppercase tracking-[0.2em] transition-all cursor-pointer rounded-sm ${
            activeTab === "design" ? "bg-neutral-950 text-white" : "text-neutral-500 hover:text-neutral-900"
          }`}
        >
          <Palette size={12} /> Design Graphique
        </button>
      </div>

      {/* GRILLE DE PROJETS DYNAMIQUE (TEXTE HAUT, IMAGE DESSOUS) */}
      {activeTab === "design" ? (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 flex-1 content-start overflow-y-auto pr-2 custom-scrollbar pb-4">
          {posters.map((poster, i) => (
            <motion.div
              key={poster.num}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to="/projets/poster"
                className="panel-border group block overflow-hidden bg-white/70 hover:border-black/20"
              >
                <div className="aspect-[9/16] overflow-hidden bg-neutral-900">
                  <img
                    src={poster.img}
                    alt={`Affiche graphique ${poster.num}`}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${poster.num === "04" ? "object-contain" : "object-cover"} group-hover:scale-[1.03] transition-transform duration-500 ease-out`}
                  />
                </div>
                <div className="flex items-center justify-between p-4">
                  <span className="text-[9px] font-bold text-neutral-400 tracking-widest">// ART.DIR // {poster.num}</span>
                  <span className="flex items-center gap-1 text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-700">
                    Photoshop <ArrowUpRight size={12} />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1 overflow-y-auto pr-2 custom-scrollbar pb-4">
        <AnimatePresence mode="wait">
          {webProjects.map((project, i) => (
            <motion.div
              key={`${activeTab}-${i}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="panel-border flex flex-col justify-between group hover:border-black/20 bg-white/70 overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.02)]"
            >
              {/* 1. ZONE DE TEXTE (HAUT) */}
              <div className="p-6 md:p-8 space-y-4">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[9px] font-bold text-neutral-400 tracking-widest">
                    // {activeTab === "web" ? "SYS.EXEC" : "ART.DIR"} // {project.num}
                  </span>
                  <div className="flex items-center gap-1.5 flex-wrap justify-end">
                    {project.badge && (
                      <span className="text-[8px] font-mono uppercase tracking-wider text-neutral-600 bg-neutral-100 border border-neutral-200/80 px-1.5 py-0.5 rounded-sm">
                        {project.badge}
                      </span>
                    )}
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-neutral-700 bg-black/5 border border-black/10 px-2 py-0.5 rounded-sm">
                      {project.tech}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-black uppercase tracking-tighter text-neutral-950 group-hover:text-blue-600 transition duration-300 min-h-[56px] line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-neutral-600 leading-relaxed font-normal line-clamp-3 min-h-[54px]">
                    {project.desc}
                  </p>
                </div>
              </div>

              {/* 2. ENCADRÉ VISUEL DE PRÉSENTATION (MILIEU) */}
              <div className="px-6 md:px-8 pointer-events-none">
                <div className="w-full aspect-[16/10] overflow-hidden panel-border bg-neutral-100 relative">
                  <img 
                    src={project.img} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale-[35%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500 ease-out"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute bottom-2 right-2 text-[8px] font-mono text-neutral-400 tracking-widest uppercase">
                    preview_sys
                  </div>
                </div>
              </div>

              {/* 3. NAVIGATION (BAS) */}
              <div className="p-6 md:p-8 pt-4">
                <Link 
                  to={`/projets/${project.slug}`}
                  className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-500 group-hover:text-neutral-950 transition-colors cursor-pointer w-fit"
                >
                  {activeTab === "web" ? (
                    <>Détails techniques <ExternalLink size={12} /></>
                  ) : (
                    <>Consulter <ArrowUpRight size={12} /></>
                  )}
                </Link>
              </div>

            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      )}
    </div>
  );
}