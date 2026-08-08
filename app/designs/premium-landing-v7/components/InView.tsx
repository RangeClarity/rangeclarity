"use client";

import { useEffect, useRef } from "react";
import { rcTrack, type RcEvent } from "@/lib/analytics";

/** Zero-height sentinel that fires a privacy-safe rcTrack event once on view. */
export function InView({
  event,
  eventProps,
}: {
  event: RcEvent;
  eventProps?: Record<string, string>;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const fired = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !fired.current) {
            fired.current = true;
            rcTrack(event, eventProps);
            io.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event]);
  return <span ref={ref} aria-hidden="true" style={{ display: "block", height: 0 }} />;
}
