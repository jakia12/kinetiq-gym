"use client";
import { useEffect, useState } from "react";

/** Adds a class after hydration so CSS can animate in. */
export default function RevealOnMount({ children, className = "" }) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className={`${className} ${ready ? "reveal-in" : "reveal"}`}>
      {children}
    </div>
  );
}
