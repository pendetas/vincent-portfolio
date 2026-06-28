import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Simple active link detection
      const sections = ["hero", "about", "experiences", "skills", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "HERO", id: "hero" },
    { name: "ABOUT", id: "about" },
    { name: "EXPERIENCES", id: "experiences" },
    { name: "SKILLS", id: "skills" },
    { name: "CONTACT ME", id: "contact" }
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md border-neutral-900 py-4 shadow-2xl"
          : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo / Name */}
        <a
          href="#hero"
          className="group flex flex-col items-start font-mono text-left cursor-pointer"
        >
          <span className="font-serif font-bold text-xl tracking-wide text-white transition-colors duration-300 group-hover:text-accent">
            VINCENT ALVARO
          </span>
          <span className="text-[10px] tracking-[0.2em] text-neutral-500 font-medium">
            INTERIOR DESIGN
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-10 font-mono text-xs font-semibold tracking-wider">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`relative py-2 cursor-pointer transition-colors duration-300 ${
                activeSection === link.id
                  ? "text-accent"
                  : "text-neutral-500 hover:text-neutral-200"
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-accent rounded-full" />
              )}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-white p-2 focus:outline-none cursor-pointer hover:text-accent transition-colors"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0d0d0d] border-b border-neutral-900 py-6 px-6 shadow-2xl flex flex-col space-y-4 font-mono text-sm tracking-wider">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setMobileMenuOpen(false)}
              className={`text-left py-2 font-medium border-b border-neutral-900 pb-2 ${
                activeSection === link.id ? "text-accent font-bold" : "text-neutral-400"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
