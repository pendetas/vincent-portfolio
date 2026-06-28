import { X } from "lucide-react";
import { Project } from "../types";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImage, setActiveImage] = useState<string>(project?.primaryImage || "");

  useEffect(() => {
    if (project) {
      setActiveImage(project.primaryImage);
      // Disable body scrolling when modal is open
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [project]);

  if (!project) return null;

  const imagesList = [project.primaryImage, ...project.additionalImages].filter(Boolean);

  return createPortal(
    <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/95 backdrop-blur-md flex items-start justify-center p-4 pt-20 md:items-center md:p-8 animate-fade-in">
      <div className="relative w-full max-w-7xl bg-card-bg rounded-sm border border-neutral-900 shadow-2xl flex flex-col md:flex-row overflow-hidden max-h-[90vh]">
        
        {/* Left Side: Heavy visual gallery */}
        <div className="md:w-3/5 bg-[#0a0a0a] p-4 flex flex-col justify-between border-r border-neutral-900 overflow-hidden h-[50vh] md:h-auto">
          {/* Active rendering view */}
          <div className="flex-grow flex items-center justify-center relative overflow-hidden rounded-sm group">
            {activeImage ? (
              <img
                src={activeImage}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-sm max-h-[45vh] md:max-h-[65vh] transition-transform duration-700"
              />
            ) : null}
            <div className="absolute top-4 left-4 font-mono text-[9px] tracking-widest text-accent uppercase bg-[#0a0a0a]/90 px-3 py-1.5 rounded-sm border border-neutral-800 font-semibold">
              {project.category}
            </div>
          </div>

          {/* Gallery thumbnails */}
          {imagesList.length > 1 && (
            <div className="flex space-x-3 mt-4 overflow-x-auto pb-2 scrollbar-none justify-center">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative flex-shrink-0 w-20 h-14 rounded-sm overflow-hidden border transition-all ${
                    activeImage === img ? "border-accent scale-105" : "border-neutral-900 opacity-60 hover:opacity-100"
                  }`}
                >
                  {img ? (
                    <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  ) : null}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Side: Design stats and details (Structured like PDF) */}
        <div className="md:w-2/5 p-6 md:p-10 overflow-y-auto flex flex-col justify-between h-[40vh] md:h-auto">
          <div>
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="font-mono text-xs text-neutral-500 tracking-wider block mb-1">
                  {project.date}
                </span>
                <h3 className="text-2xl font-serif text-white uppercase leading-none mb-2">
                  {project.title}
                </h3>
                <p className="text-accent font-serif italic text-sm">{project.subtitle}</p>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-sm text-neutral-500 hover:text-accent hover:bg-[#0a0a0a] border border-transparent hover:border-neutral-800 transition-all cursor-pointer"
                title="Close Sheet"
              >
                <X size={20} />
              </button>
            </div>

            {/* Spec Sheet blocks mimicking slide representation */}
            <div className="space-y-6">
              {/* Overview */}
              <div className="border-l-2 border-accent/30 pl-4 py-1">
                <h4 className="font-mono text-[10px] text-accent font-bold tracking-widest mb-1.5 uppercase">PROJECT OVERVIEW</h4>
                <p className="text-neutral-300 text-sm font-light leading-relaxed font-sans">{project.overview}</p>
              </div>

              {/* Design Approach */}
              <div className="border-l-2 border-accent/30 pl-4 py-1">
                <h4 className="font-mono text-[10px] text-accent font-bold tracking-widest mb-1.5 uppercase">DESIGN APPROACH</h4>
                <p className="text-neutral-300 text-sm font-serif italic font-light leading-relaxed">{project.approach}</p>
              </div>

              {/* Design Styles / Key Features */}
              <div className="border-l-2 border-accent/30 pl-4 py-1">
                <h4 className="font-mono text-[10px] text-accent font-bold tracking-widest mb-2.5 uppercase">
                  {project.isKeyFeatures ? "KEY FEATURES" : "DESIGN STYLES"}
                </h4>
                <ul className="space-y-2">
                  {project.stylesOrKeyFeatures.map((feat, index) => (
                    <li key={index} className="text-neutral-300 text-sm font-light leading-relaxed flex items-start font-sans">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mr-2.5 mt-2 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Outcome */}
              <div className="border-l-2 border-accent/30 pl-4 py-1">
                <h4 className="font-mono text-[10px] text-accent font-bold tracking-widest mb-1.5 uppercase">OUTCOME</h4>
                <p className="text-neutral-300 text-sm font-light leading-relaxed font-mono text-xs">{project.outcome}</p>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-neutral-900 flex justify-between items-center text-[10px] font-mono text-neutral-500 uppercase">
            <span>Interior Design Internship Spec</span>
            <span className="text-accent font-semibold">Slide Module #{project.id.slice(0, 3)}</span>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
