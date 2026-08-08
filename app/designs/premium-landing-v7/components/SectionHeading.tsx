import type { ReactNode } from "react";
import styles from "../premium.module.css";

/**
 * Shared section heading block: mono eyebrow + serif display H2 + optional lead.
 */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  center = false,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  center?: boolean;
  id?: string;
}) {
  return (
    <div
      className={[styles.sectionHead, center ? styles.center : ""]
        .filter(Boolean)
        .join(" ")}
    >
      {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
      <h2 id={id} className={styles.h2}>
        {title}
      </h2>
      {lead ? <p className={styles.lead}>{lead}</p> : null}
    </div>
  );
}
