import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layers, Monitor, Server, Palette } from "lucide-react";

type Level = "Maîtrise" | "À l'aise" | "En progression";

interface Skill {
  n: string;
  level: Level;
  // Projets du portfolio où la compétence a été utilisée
  projects?: { label: string; slug: string }[];
}

const HAV = { label: "H-A-Valeur", slug: "site-vitrine" };
const DUNE = { label: "Dune 2", slug: "site-dune-2" };
const CINE = { label: "Ciné-Club", slug: "site-cineclub" };
const POSTERS = { label: "Affiches", slug: "poster" };

// Nombre de segments remplis pour chaque niveau (sur 3)
const LEVEL_STEPS: Record<Level, number> = {
  "Maîtrise": 3,
  "À l'aise": 2,
  "En progression": 1,
};

export default function Skills() {
  const categories: { name: string; icon: ReactNode; skills: Skill[] }[] = [
    {
      name: "Web Design & UX",
      icon: <Layers size={14} className="text-neutral-400" />,
      skills: [
        { n: "Figma", level: "À l'aise" },
        { n: "Prototypage UI", level: "Maîtrise" },
        { n: "WordPress", level: "Maîtrise" },
      ],
    },
    {
      name: "Dev Front-End",
      icon: <Monitor size={14} className="text-neutral-400" />,
      skills: [
        { n: "HTML / CSS", level: "Maîtrise", projects: [HAV, DUNE, CINE] },
        { n: "JavaScript", level: "En progression", projects: [DUNE, CINE] },
        { n: "React.js", level: "En progression", projects: [CINE] },
        { n: "Three.js", level: "En progression" },
        { n: "Tailwind CSS", level: "À l'aise" },
        { n: "Material-UI", level: "À l'aise", projects: [CINE] },
      ],
    },
    {
      name: "Dev Back-End",
      icon: <Server size={14} className="text-neutral-400" />,
      skills: [
        { n: "SQL", level: "À l'aise", projects: [HAV] },
        { n: "PHP", level: "En progression", projects: [HAV] },
      ],
    },
    {
      name: "Design Graphique",
      icon: <Palette size={14} className="text-neutral-400" />,
      skills: [
        { n: "Photoshop (compositing)", level: "Maîtrise", projects: [POSTERS] },
        { n: "After Effects (motion)", level: "À l'aise" },
        { n: "Premiere Pro (montage)", level: "À l'aise" },
      ],
    },
  ];

  return (
    <div className="md:col-span-12 md:row-span-4 grid grid-cols-1 md:grid-cols-2 gap-4 h-full overflow-y-auto pr-2 custom-scrollbar pb-4">
      {categories.map((cat, idx) => (
        <div key={idx} className="panel-border p-8 flex flex-col justify-between group hover:border-black/20 transition-colors bg-white/70">
          <div>
            <div className="flex items-center gap-3 mb-6">
              {cat.icon}
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-600 group-hover:text-blue-600 transition-colors">{cat.name}</h3>
            </div>

            <div className="space-y-5">
              {cat.skills.map((skill, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest">
                    <span className="text-neutral-900">{skill.n}</span>
                    <span className="text-[10px] text-neutral-500 normal-case tracking-normal font-semibold">{skill.level}</span>
                  </div>
                  {/* Niveau en 3 segments */}
                  <div className="grid grid-cols-3 gap-1">
                    {[1, 2, 3].map((step) => (
                      <motion.div
                        key={step}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4, delay: step * 0.1 }}
                        className={`h-1 rounded-full ${
                          step <= LEVEL_STEPS[skill.level]
                            ? "bg-neutral-900 group-hover:bg-blue-600 transition-colors"
                            : "bg-black/10"
                        }`}
                      />
                    ))}
                  </div>
                  {skill.projects && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      <span className="text-[9px] font-mono text-neutral-400">Utilisé dans :</span>
                      {skill.projects.map((p) => (
                        <Link
                          key={p.slug}
                          to={`/projets/${p.slug}`}
                          className="text-[9px] font-mono uppercase tracking-wider text-neutral-600 bg-black/5 border border-black/10 px-1.5 py-0.5 rounded-sm hover:text-neutral-950 hover:border-black/30 transition"
                        >
                          {p.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <span className="text-[9px] font-mono text-neutral-400 mt-6">// Auto-évaluation</span>
        </div>
      ))}
    </div>
  );
}
