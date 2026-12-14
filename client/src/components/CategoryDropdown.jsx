import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";

export default function CategoryDropdown({ label, options }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <div ref={ref} className="relative flex-1 basis-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className={`flex h-full min-h-[56px] w-full items-center justify-between gap-2 rounded-xl border px-4 py-3.5 text-left text-sm font-semibold leading-snug transition-colors ${
          open
            ? "border-brand-400 bg-white text-ink-900"
            : "border-white/15 bg-white/5 text-white hover:bg-white/10"
        }`}
      >
        {label}
        <ChevronDown
          size={16}
          className={`shrink-0 transition-transform ${open ? "rotate-180 text-ink-500" : "text-white/70"}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl bg-white p-2 shadow-soft ring-1 ring-ink-100">
          {options.map((opt) => (
            <Link
              key={opt.label}
              to={opt.to}
              onClick={() => setOpen(false)}
              className="group flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-sm font-medium text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
            >
              {opt.label}
              {opt.label.startsWith("All") && (
                <ArrowUpRight size={14} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
