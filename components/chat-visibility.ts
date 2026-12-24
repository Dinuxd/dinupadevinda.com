"use client";

import { useEffect, useState } from "react";

/** True while the visitor scrolls down to read, so the chat button can step aside. */
export function useReadingScroll() {
  const [reading, setReading] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const update = () => {
      const now = window.scrollY;
      const atEnd = now + window.innerHeight >= document.documentElement.scrollHeight - 80;
      if (atEnd || now < 80) setReading(false);
      else if (Math.abs(now - last) > 8) setReading(now > last);
      else return;
      last = now;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return reading;
}
