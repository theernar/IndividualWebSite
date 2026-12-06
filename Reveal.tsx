import { useEffect, useRef, type ReactNode, type ElementType } from "react";
import { cn } from "@/lib/utils";

export function Reveal({ children, className, delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string; delay?: number; as?: ElementType }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { el.classList.add("is-in"); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>{children}</Tag>;
}

export function Eyebrow({ n, children, dark }: { n: string; children: ReactNode; dark?: boolean }) {
  return (
    <div className={cn("flex items-center gap-4 font-mono text-xs uppercase tracking-[0.2em]", dark ? "text-ink-muted" : "text-muted-foreground")}>
      <span className={dark ? "text-accent" : "text-foreground"}>({n})</span>
      <span className={cn("h-px w-10", dark ? "bg-ink-line" : "bg-border")} />
      <span>{children}</span>
    </div>
  );
}
