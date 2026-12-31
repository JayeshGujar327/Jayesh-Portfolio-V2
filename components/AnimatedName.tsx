"use client";

import localFont from "next/font/local";
import { useEffect, useRef } from "react";

const fraunces = localFont({
  src: [
    { path: "../public/fonts/Fraunces_700Bold.ttf", weight: "700", style: "normal" },
    { path: "../public/fonts/Fraunces_700Bold_Italic.ttf", weight: "700", style: "italic" },
  ],
});

export default function AnimatedName() {
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const node = title.current;
    if (!node || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add("name-arrival");
        observer.disconnect();
      }
    }, { threshold: 0.35 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <h1 ref={title} className={fraunces.className + " profile-name"} aria-label="Jayesh Gujar">
      {["Jayesh", "Gujar."].map((word, index) => (
        <span key={word} aria-hidden="true">
          {Array.from(word, (letter, i) => (
            <span key={i} style={{animationDelay: (index * 6 + i) * 42 + "ms"}}>
              <span>{letter}</span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
