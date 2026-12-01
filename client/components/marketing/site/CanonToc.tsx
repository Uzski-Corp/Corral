"use client";

import { useEffect, useRef, useState } from "react";

export function CanonToc({ items }: { items: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(items[0]?.id ?? "");
  const key = items.map((item) => item.id).join("|");
  const itemsRef = useRef(items);
  itemsRef.current = items;

  useEffect(() => {
    const nodes = itemsRef.current.map((item) => document.getElementById(item.id)).filter((node): node is HTMLElement => !!node);
    if (!nodes.length) return;
    const seen = new IntersectionObserver((entries) => {
      const hit = entries.filter((entry) => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (hit?.target.id) setCurrent(hit.target.id);
    }, { rootMargin: "-72px 0px -60% 0px", threshold: [0, 1] });
    for (const node of nodes) seen.observe(node);
    return () => seen.disconnect();
  }, [key]);

  return (
    <nav className="canon-toc" aria-label="On this page">
      <p className="canon-toc-label">On this page</p>
      <div className="canon-toc-list">
        {items.map((item) => (
          <a key={item.id} href={`#${item.id}`} className={item.id === current ? "is-current" : undefined} onClick={() => setCurrent(item.id)}>{item.label}</a>
        ))}
      </div>
    </nav>
  );
}
