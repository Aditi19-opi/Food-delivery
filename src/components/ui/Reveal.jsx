import React, { useEffect, useRef, useState } from "react";
import "./ui.css";

export const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return true;
    return (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches
    );
  });

  useEffect(() => {
    if (visible || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px" }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      style={{ "--reveal-delay": `${delay}ms` }}
      className={`ui-reveal ${visible ? "is-visible" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
};

export const SectionHeader = ({ eyebrow, title, subtitle, action }) => (
  <div className="ui-section-header">
    <div>
      {eyebrow && <span className="ui-section-eyebrow">{eyebrow}</span>}
      <h2 className="ui-section-title">{title}</h2>
      {subtitle && <p className="ui-section-subtitle">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

export const EmptyState = ({ icon, title, description, action }) => (
  <div className="ui-empty-card">
    {icon && <div className="ui-empty-icon">{icon}</div>}
    <h3>{title}</h3>
    {description && <p>{description}</p>}
    {action}
  </div>
);

export const FoodGridSkeleton = ({ count = 8 }) => (
  <div className="ui-skeleton-grid" aria-label="Loading menu items">
    {Array.from({ length: count }).map((_, idx) => (
      <div className="ui-skeleton-card" key={idx}>
        <div className="ui-skeleton-box ui-skeleton-img" />
        <div className="ui-skeleton-box ui-skeleton-line" />
        <div className="ui-skeleton-box ui-skeleton-line short" />
        <div className="ui-skeleton-box ui-skeleton-line price" />
      </div>
    ))}
  </div>
);
