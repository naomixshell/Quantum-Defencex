import { motion } from "framer-motion";
import { useMemo } from "react";
import { useInertiaScroll } from "@/hooks/useInertiaScroll";

import type { ReactNode } from "react";

export interface TimelineItem {
  id: string;
  title: string;
  subtitle?: string;
  date?: string;
  content?: ReactNode;
}

export default function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useInertiaScroll<HTMLDivElement>();
  const list = useMemo(() => items, [items]);

  return (
    <div ref={ref} className="relative max-h-[80vh] overflow-y-auto pr-2">
      <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-gold/60 via-gold/30 to-transparent" />
      <ul className="relative pl-10 space-y-8">
        {list.map((it, idx) => (
          <motion.li
            key={it.id}
            initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 120, damping: 18, mass: 0.7 }}
            className="relative"
          >
            <div className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full bg-gold shadow-[0_0_8px_2px_rgba(255,215,0,0.8)]" />
            <article className="holo-card p-4 rounded-xl bg-black/60 backdrop-blur-xs shadow-fog">
              <header className="flex items-baseline justify-between gap-4">
                <h3 className="text-lg md:text-xl font-unifraktur text-gold">{it.title}</h3>
                {it.date && <span className="text-xs text-gray-400">{it.date}</span>}
              </header>
              {it.subtitle && <p className="mt-1 text-sm text-gray-300">{it.subtitle}</p>}
              {it.content && <div className="mt-3 text-sm text-gray-200/90 leading-relaxed space-y-2">{it.content}</div>}
            </article>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
