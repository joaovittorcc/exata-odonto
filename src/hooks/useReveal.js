import { useEffect, useRef } from "react";

const DEFAULT_OPTIONS = { threshold: 0.15 };

/**
 * Adiciona a classe `is-visible` quando o elemento entra na viewport,
 * disparando o reveal de scroll definido em index.css.
 * Respeita prefers-reduced-motion via CSS (o elemento já fica visível).
 */
export function useReveal(options = DEFAULT_OPTIONS) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      options
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return ref;
}
