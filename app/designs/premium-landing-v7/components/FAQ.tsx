"use client";

import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { rcTrack } from "@/lib/analytics";
import { FAQS } from "../data/copy";
import styles from "../premium.module.css";

/** Section 8b — FAQ accordion. */
export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  function toggle(i: number) {
    setOpen((cur) => {
      const next = cur === i ? null : i;
      if (next === i) rcTrack("faq_open", { index: String(i) });
      return next;
    });
  }

  return (
    <section id="faq" className={styles.section}>
      <div className={styles.container}>
        <SectionHeading center eyebrow="FAQ" title="Questions, answered plainly" />
        <div className={styles.faqList}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={styles.faqItem}>
                <button
                  type="button"
                  className={styles.faqQ}
                  aria-expanded={isOpen}
                  aria-controls={`faq-a-${i}`}
                  onClick={() => toggle(i)}
                >
                  <span>{f.q}</span>
                  <svg
                    className={`${styles.faqIcon} ${isOpen ? styles.faqIconOpen : ""}`}
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
                {isOpen ? (
                  <p id={`faq-a-${i}`} className={styles.faqA}>
                    {f.a}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
