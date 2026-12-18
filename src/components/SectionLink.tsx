import type { MouseEvent, ReactNode } from "react";
import { scrollToSection } from "../lib/scroll.ts";

type SectionLinkProps = {
  id: string;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
  "aria-current"?: "true";
};

export function SectionLink({
  id,
  className,
  children,
  onNavigate,
  "aria-current": current,
}: SectionLinkProps) {
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate?.();
    scrollToSection(id);
  };

  return (
    <a href={`#${id}`} className={className} onClick={onClick} aria-current={current}>
      {children}
    </a>
  );
}
