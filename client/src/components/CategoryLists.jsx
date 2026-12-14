import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, CheckCircle2, Home, Building2 } from "lucide-react";
import TiltCard from "./TiltCard";

const categoryIcons = [Home, Building2];

export default function CategoryLists({ categories }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {categories.map((cat, i) => {
        const Icon = categoryIcons[i];
        const items = cat.options.filter((o) => !o.label.startsWith("All"));
        const viewAll = cat.options.find((o) => o.label.startsWith("All"));

        return (
          <TiltCard
            key={cat.label}
            className="group relative h-full overflow-hidden rounded-2xl bg-white shadow-soft ring-1 ring-black/5 transition-shadow duration-300 hover:shadow-lg"
          >
            <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-600 to-brand-400" />

            <div className="flex items-center justify-between gap-3 px-5 pb-4 pt-6">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white shadow-soft transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
                  <Icon size={21} />
                </span>
                <div>
                  <h3 className="text-base font-extrabold tracking-tight text-brand-900">
                    {cat.label}
                  </h3>
                  <p className="text-xs font-medium text-ink-400">
                    {items.length} services available
                  </p>
                </div>
              </div>
            </div>

            <ul className="space-y-0.5 px-3 pb-3">
              {items.map((opt) => (
                <li key={opt.label}>
                  <Link
                    to={opt.to}
                    className="group/item flex items-center justify-between gap-2 rounded-xl px-2.5 py-2.5 text-sm font-semibold text-ink-700 transition-colors hover:bg-brand-50 hover:text-brand-700"
                  >
                    <span className="flex items-center gap-2.5">
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-brand-300 transition-colors group-hover/item:text-brand-600"
                      />
                      {opt.label}
                    </span>
                    <ArrowRight
                      size={14}
                      className="shrink-0 -translate-x-1 text-brand-500 opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>

            {viewAll && (
              <Link
                to={viewAll.to}
                className="group/all flex items-center justify-between gap-2 border-t border-ink-100 bg-brand-50/60 px-5 py-3.5 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-100"
              >
                {viewAll.label}
                <ArrowUpRight
                  size={15}
                  className="shrink-0 transition-transform duration-300 group-hover/all:translate-x-0.5 group-hover/all:-translate-y-0.5"
                />
              </Link>
            )}
          </TiltCard>
        );
      })}
    </div>
  );
}
