import type { ReactNode } from "react";
import styles from "../premium.module.css";

/** Neutral surface container with warm border + soft elevation. */
export function Panel({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "aside";
}) {
  return (
    <Tag className={[styles.panel, className].filter(Boolean).join(" ")}>
      {children}
    </Tag>
  );
}
