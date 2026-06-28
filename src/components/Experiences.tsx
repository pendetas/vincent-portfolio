import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MoveRight, Filter } from "lucide-react";
import { PROJECTS_DATA } from "../data";
import { Project } from "../types";
import ProjectModal from "./ProjectModal";

function getProjectType(project: Project) {
  if (project.id === "personal-project") return "Personal Project";
  if (project.id === "freelance-project") return "Freelance Project";
  return "University Project";
}

function getProjectName(project: Project) {
  if (project.id === "personal-project" || project.id === "freelance-project") {
    return project.subtitle;
  }

  return project.title;
}

function getProjectContext(project: Project) {
  if (project.id === "personal-project" || project.id === "freelance-project") {
    return project.category;
  }

  return project.subtitle;
}

export default function Experiences() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const categories = ["ALL", "RESIDENTIAL", "COMMERCIAL", "CULTURAL", "OFFICE & RETAIL"];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (selectedCategory === "ALL") return true;
    if (selectedCategory === "RESIDENTIAL") {
      return project.category.includes("Residential");
    }
    if (selectedCategory === "COMMERCIAL") {
      return project.category.includes("Commercial");
    }
    if (selectedCategory === "CULTURAL") {
      return project.category.includes("Cultural") || project.category.includes("Public");
    }
    if (selectedCategory === "OFFICE & RETAIL") {
      return project.category.includes("Office") || project.category.includes("Retail");
    }
    return true;
  });

  return (
    <section id="experiences" className="bg-dark-bg text-[#e5e5e5] py-24 border-t border-neutral-900 relative">
      {/* Background elegant subtle radial warm glow */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[300px] h-[300px] bg-accent/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-neutral-900 pb-8">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <span className="h-[1px] w-8 bg-accent/40" />
              <h4 className="font-mono text-[10px] text-accent tracking-[0.25em] uppercase">SELECTED PORTFOLIO WORKS</h4>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-white uppercase">
              Experiences
            </h2>
          </div>

          <p className="mt-4 md:mt-0 max-w-sm text-neutral-400 font-mono text-xs md:text-sm font-light leading-relaxed">
            Crafting immersive environments through the balance of materiality, light, and architectural spatiality.
          </p>
        </div>

        {/* Dynamic Nav/Filters */}
        <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-12 font-mono text-[10px] md:text-xs">
          <div className="flex items-center space-x-1.5 text-neutral-500 mr-2 border-r border-neutral-900 pr-4">
            <Filter size={12} className="text-accent/60" />
            <span className="tracking-wider">FILTER CATEGORY:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-sm border transition-all duration-300 font-medium tracking-wider uppercase ${
                selectedCategory === cat
                  ? "bg-accent text-[#0a0a0a] border-accent font-bold shadow-lg"
                  : "bg-card-bg text-neutral-400 border-neutral-900 hover:text-white hover:border-neutral-700"
              } cursor-pointer`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Main Work Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group relative flex flex-col justify-between bg-card-bg border border-neutral-900 rounded-sm overflow-hidden h-full hover:border-accent/40 transition-colors duration-500 shadow-2xl"
              >
                {/* Image Section */}
                <div className="relative overflow-hidden aspect-[16/10] bg-neutral-950 cursor-pointer" onClick={() => setActiveProject(project)}>
                  {/* Subtle draft grid overlay */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/15 transition-colors duration-500 z-10" />
                  
                  {/* Real-time project type pin */}
                  <span className="absolute top-4 left-4 z-20 bg-[#0a0a0a]/90 backdrop-blur-sm border border-neutral-800 text-[9px] font-mono tracking-[0.15em] text-accent px-3 py-1.5 rounded-sm uppercase font-semibold">
                    {getProjectType(project)}
                  </span>

                  {project.primaryImage ? (
                    <img
                      src={project.primaryImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out scale-102 group-hover:scale-105 grayscale group-hover:grayscale-0 group-hover:brightness-105"
                    />
                  ) : null}
                </div>

                {/* Info Section representing project card summary */}
                <div className="p-6 md:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <div className="mb-5 flex items-center justify-between gap-4 border-b border-neutral-900 pb-4">
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                        {project.date}
                      </span>
                      <span className="shrink-0 border border-neutral-800 bg-neutral-950 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-accent">
                        {getProjectType(project)}
                      </span>
                    </div>

                    <h3 className="mb-3 font-serif text-2xl leading-tight tracking-wide text-white transition-colors group-hover:text-accent md:text-3xl">
                      {getProjectName(project)}
                    </h3>

                    <p className="mb-6 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-neutral-500">
                      {getProjectContext(project)}
                    </p>

                    <div className="space-y-5">
                      <p className="font-mono text-[11px] leading-relaxed tracking-wide text-neutral-400 md:min-h-[3.9rem]">
                        {project.overview}
                      </p>

                      <div className="grid gap-3 border-t border-neutral-900 pt-4 font-mono text-[10px] uppercase tracking-[0.14em]">
                        <div className="grid grid-cols-[4.5rem_1fr] gap-3">
                          <span className="text-neutral-600">Scope</span>
                          <span className="text-neutral-300">{project.category}</span>
                        </div>
                        <div className="grid grid-cols-[4.5rem_1fr] gap-3">
                          <span className="text-neutral-600">Focus</span>
                          <span className="text-accent/85 normal-case tracking-normal font-serif italic text-sm leading-snug">
                            {project.approach}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-6 border-t border-neutral-900 flex justify-between items-center">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="group/btn flex items-center space-x-3 text-[10px] font-mono font-bold tracking-[0.15em] text-[#eeeeee] uppercase hover:text-accent transition-colors cursor-pointer"
                    >
                      <span className="border-b border-transparent group-hover/btn:border-accent">VIEW SPEC SHEET</span>
                      <MoveRight size={14} className="group-hover/btn:translate-x-1 transition-transform text-accent" />
                    </button>

                    <span className="text-[10px] font-mono text-neutral-700 font-medium tracking-tighter">
                      SECURED RENDERING
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Render the full-screen view panel modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
