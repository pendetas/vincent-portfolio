import { Grid, Lightbulb } from "lucide-react";
import { SKILLS_DATA } from "../data";

interface SkillMarqueeProps {
  skills: string[];
  reverse?: boolean;
}

function SkillMarquee({ skills, reverse = false }: SkillMarqueeProps) {
  const repeatedSkills = [...skills, ...skills];

  return (
    <div className="skill-marquee group overflow-hidden border-y border-neutral-900 bg-[#080808]">
      <div className={`skill-marquee-track ${reverse ? "skill-marquee-track-reverse" : ""}`}>
        {repeatedSkills.map((skill, index) => (
          <div
            key={`${skill}-${index}`}
            className="flex shrink-0 items-center gap-5 border-r border-neutral-900 px-8 py-7 md:px-12 md:py-9"
            aria-hidden={index >= skills.length}
          >
            <span className="font-mono text-[9px] font-semibold tracking-[0.2em] text-accent">
              {String((index % skills.length) + 1).padStart(2, "0")}
            </span>
            <span className="whitespace-nowrap font-serif text-2xl tracking-tight text-neutral-200 md:text-4xl">
              {skill}
            </span>
            <span className="h-1 w-1 rounded-full bg-accent/60" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const softwareSkills = SKILLS_DATA.find((group) => group.category.includes("SOFTWARE"))?.skills ?? [];
  const softSkills = SKILLS_DATA.find((group) => group.category.includes("SOFT SKILLS"))?.skills ?? [];

  return (
    <section id="skills" className="relative overflow-hidden border-t border-neutral-900 bg-[#0a0a0a] py-24 text-white">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_top,rgba(10,10,10,0.4),transparent)]" />

      <div className="relative z-10">
        <div className="mx-auto mb-16 flex max-w-7xl flex-col justify-between border-b border-neutral-900 px-6 pb-8 md:flex-row md:items-end md:px-12">
          <div>
            <div className="mb-3 flex items-center space-x-2">
              <span className="h-[1px] w-8 bg-accent/40" />
              <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">CAPABILITY INDEX</h4>
            </div>
            <h2 className="font-serif text-4xl uppercase tracking-tight text-white md:text-5xl lg:text-6xl">
              Skills
            </h2>
          </div>
          <p className="mt-4 max-w-sm font-serif text-base italic leading-relaxed text-neutral-400 md:mt-0">
            Technical tools and collaborative strengths supporting a complete interior design workflow.
          </p>
        </div>

        <div className="space-y-10">
          <div>
            <div className="mx-auto mb-4 flex max-w-7xl items-center gap-3 px-6 md:px-12">
              <Grid size={16} className="text-accent/60" />
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                Software Utilities
              </h3>
            </div>
            <SkillMarquee skills={softwareSkills} />
          </div>

          <div>
            <div className="mx-auto mb-4 flex max-w-7xl items-center gap-3 px-6 md:px-12">
              <Lightbulb size={16} className="text-accent/60" />
              <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                Behavioral Competencies
              </h3>
            </div>
            <SkillMarquee skills={softSkills} reverse />
          </div>
        </div>
      </div>
    </section>
  );
}
