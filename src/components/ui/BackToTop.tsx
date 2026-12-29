import { useEffect, useState, type RefObject } from "react";
import { ArrowUp } from "lucide-react";

export function BackToTop({ targetRef }: { targetRef: RefObject<HTMLDivElement | null> }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(([entry]) =>
      setVisible(!entry?.isIntersecting && (entry ? entry.boundingClientRect.top < window.innerHeight / 2 : false)),
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [targetRef]);

  return (
    <button
      type="button"
      onClick={() => targetRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
      aria-label="Revenir à la navigation"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`group fixed bottom-6 right-6 z-40 flex size-11 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-all duration-300 ease-out hover:shadow-xl active:scale-95 motion-reduce:transition-none ${visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-4 scale-75 opacity-0"
        }`}
    >
      <ArrowUp size={18} className="transition-transform duration-300 group-hover:-translate-y-1" />
    </button>
  );
}