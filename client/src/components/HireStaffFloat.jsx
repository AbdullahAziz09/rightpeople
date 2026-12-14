import { useEffect, useState } from "react";
import { Phone, Plus } from "lucide-react";

export default function HireStaffFloat() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { rootMargin: "0px 0px -120px 0px" }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href="tel:+971500000000"
      className={`fixed bottom-6 left-6 z-40 flex items-center gap-3 rounded-full bg-gradient-to-r from-brand-800 to-brand-600 py-2 pl-2 pr-5 text-white shadow-soft ring-1 ring-white/10 transition-all duration-300 hover:scale-105 active:scale-95 ${
        hidden ? "pointer-events-none -translate-y-20 opacity-0" : "opacity-100"
      }`}
      aria-label="Call to hire staff"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
        <Plus size={18} />
      </span>
      <span className="text-sm font-bold leading-tight">Hire Staff</span>
      <span className="hidden items-center gap-1.5 border-l border-white/20 pl-3 text-sm font-medium text-ink-100 sm:flex">
        <Phone size={14} />
        +971 50 000 0000
      </span>
    </a>
  );
}
