import { cn } from "@/lib/utils";

interface SectionProps {
  title: string;
  description: string;
  icon?: string;
  bgColor?: string; // e.g. "bg-black/70"
}

export default function Section({ title, description, icon, bgColor = "bg-black/60" }: SectionProps) {
  return (
    <article className={cn("relative p-6 rounded-xl shadow-fog backdrop-blur-xs hover:shadow-glitch transition-shadow", bgColor)}>
      <div className="fog-overlay pointer-events-none" />

      {icon && <div className="text-4xl mb-4">{icon}</div>}

      <h2 className="text-2xl font-unifraktur text-gold animate-flicker">{title}</h2>

      <p className="mt-2 text-grayLight font-ajimincho">{description}</p>
    </article>
  );
}
