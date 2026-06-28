import { motion } from "motion/react";
import { Calendar, GraduationCap, MapPin, PencilRuler } from "lucide-react";
import { EDUCATION_DATA } from "../data";
import profileImg from "../assets/images/vincent-alvaro-portrait.png";

const aboutSummary =
  "My name is Vincent Alvaro, and I am an interior designer in progress with a strong interest in creating spaces that feel functional, expressive, and carefully considered. I work across residential, hospitality, workspace, commercial, retail, and cultural projects, combining spatial planning, material sensitivity, technical drawing, and rendered visualization through SketchUp, AutoCAD, Enscape, and LayOut.";

export default function AboutMe() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-neutral-900 bg-[#070707] py-14 text-white md:py-18"
    >
      <div className="pointer-events-none absolute left-[-8rem] top-20 h-80 w-80 rounded-full bg-accent/5 blur-[110px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.018] bg-[linear-gradient(to_right,#c5a059_1px,transparent_1px),linear-gradient(to_bottom,#c5a059_1px,transparent_1px)] bg-[size:32px_32px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 md:px-12 lg:grid-cols-[360px_1fr] lg:gap-14">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-accent">02 / About Me</span>
            <span className="h-px flex-1 bg-neutral-900" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="relative overflow-hidden border border-neutral-800 bg-card-bg/75 shadow-[0_18px_56px_rgba(0,0,0,0.3)]"
          >
            <div className="grid grid-cols-[0.82fr_1fr] lg:block">
              <div className="relative overflow-hidden bg-neutral-950">
              <img
                src={profileImg}
                alt="Vincent Alvaro portrait"
                referrerPolicy="no-referrer"
                className="aspect-[4/5] h-full max-h-[410px] w-full object-cover brightness-95 saturate-[0.92] lg:aspect-[4/4.6]"
              />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050505] via-[#050505]/72 to-transparent p-4">
                <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-accent">
                  Interior Design Student
                </span>
                </div>
              </div>

              <div className="flex min-w-0 flex-col justify-between p-4 lg:p-5">
                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <GraduationCap size={16} className="shrink-0 text-accent/80" />
                    <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                      Education
                    </span>
                  </div>
                  <h3 className="font-serif text-lg leading-tight text-white lg:text-xl">
                    {EDUCATION_DATA.institution}
                  </h3>
                  <p className="mt-1 font-serif text-xs italic text-accent lg:text-sm">
                    {EDUCATION_DATA.degree}
                  </p>
                </div>

                <div className="mt-4 grid gap-2 border-t border-neutral-900 pt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-neutral-400 lg:text-[9px]">
                  <div className="flex items-center gap-2">
                    <Calendar size={12} className="shrink-0 text-accent/60" />
                    <span>{EDUCATION_DATA.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={12} className="shrink-0 text-accent/60" />
                    <span>{EDUCATION_DATA.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col justify-center">
          <div className="max-w-4xl">
            <div className="mb-5 flex items-center gap-3">
              <PencilRuler size={18} className="text-accent/75" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-neutral-500">
                Profile Introduction
              </span>
            </div>

            <h2 className="max-w-3xl font-serif text-3xl leading-[1.02] tracking-tight text-white md:text-4xl lg:text-[3.35rem]">
              Designing spatial experiences with technical clarity and material sensitivity.
            </h2>

            <div className="mt-6 border-y border-neutral-900 py-6 text-neutral-300">
              <p className="max-w-3xl text-lg leading-[1.75] md:text-xl">
                {aboutSummary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
