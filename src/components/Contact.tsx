import { ArrowUpRight, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE_INFO } from "../data";

const contactDetails = [
  {
    label: "Email",
    value: PROFILE_INFO.email,
    href: `mailto:${PROFILE_INFO.email}`,
    icon: Mail
  },
  {
    label: "Phone",
    value: PROFILE_INFO.phone,
    href: `tel:${PROFILE_INFO.phone.replace(/\s+/g, "")}`,
    icon: Phone
  },
  {
    label: "Instagram",
    value: PROFILE_INFO.instagram,
    href: "https://www.instagram.com/vincent.alvaro",
    icon: Instagram
  },
  {
    label: "Location",
    value: "Surabaya, Indonesia",
    href: null,
    icon: MapPin
  }
];

export default function Contact() {
  return (
    <section id="contact" className="relative border-t border-neutral-900 bg-dark-bg py-20 text-[#e5e5e5]">
      <div className="pointer-events-none absolute bottom-10 right-0 h-80 w-80 rounded-full bg-accent/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <div className="mb-3 flex items-center space-x-2">
              <span className="h-px w-8 bg-accent/40" />
              <h4 className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
                Contact
              </h4>
            </div>
            <h2 className="max-w-xl font-serif text-4xl uppercase leading-none tracking-tight text-white md:text-5xl lg:text-6xl">
              Let&apos;s discuss the next space.
            </h2>
          </div>

          <div className="max-w-2xl lg:justify-self-end">
            <p className="font-serif text-lg italic leading-relaxed text-neutral-300 md:text-xl">
              Available for interior design internships, portfolio reviews, freelance discussions, and collaboration opportunities.
            </p>

            <a
              href={`mailto:${PROFILE_INFO.email}?subject=Portfolio Inquiry - Vincent Alvaro`}
              className="mt-8 inline-flex items-center gap-3 border border-accent bg-accent px-6 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0a0a0a] transition-colors duration-300 hover:bg-white hover:border-white"
            >
              Email Vincent
              <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="mt-14 grid gap-3 border-y border-neutral-900 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {contactDetails.map((detail) => {
            const Icon = detail.icon;
            const content = (
              <div className="group flex min-h-28 flex-col justify-between border border-neutral-900 bg-card-bg/60 p-5 transition-colors duration-300 hover:border-accent/45">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                    {detail.label}
                  </span>
                  <Icon size={16} className="text-accent/70" />
                </div>
                <span className="mt-7 break-words font-mono text-xs tracking-wide text-neutral-300 transition-colors duration-300 group-hover:text-white">
                  {detail.value}
                </span>
              </div>
            );

            return detail.href ? (
              <a key={detail.label} href={detail.href} target={detail.label === "Instagram" ? "_blank" : undefined} rel={detail.label === "Instagram" ? "noreferrer" : undefined}>
                {content}
              </a>
            ) : (
              <div key={detail.label}>{content}</div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-neutral-900/60 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500 md:flex-row md:items-center md:justify-between">
          <span>Portfolio By: {PROFILE_INFO.name}</span>
          <span>Petra Christian University</span>
          <span>Interior Design</span>
        </div>
      </div>
    </section>
  );
}
