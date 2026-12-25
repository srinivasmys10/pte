import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

export function Reveal({
  children,
  className = "",
  delay = 0,
  as: Tag = "div",
  ...rest
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? " is-visible" : ""}${
        className ? ` ${className}` : ""
      }`}
      style={{ "--reveal-delay": `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  light = false,
  children,
}) {
  return (
    <div
      className={`section-heading section-heading--${align}${
        light ? " section-heading--light" : ""
      }`}
    >
      <div className="section-heading__main">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {lede && <p className="section-heading__lede">{lede}</p>}
      </div>
      {children && <div className="section-heading__aside">{children}</div>}
    </div>
  );
}

export function WeightBars({ items, max = 35, highlight = [] }) {
  return (
    <div className="weight-bars" role="list">
      {items.map((item, i) => {
        const width = Math.max(3, Math.min(100, (item.value / max) * 100));
        const isHot = highlight.includes(item.name);
        return (
          <div
            className={`weight-row${isHot ? " is-hot" : ""}`}
            role="listitem"
            key={item.name}
          >
            <div className="weight-row__meta">
              <span className="weight-row__index mono">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="weight-row__name">{item.name}</span>
              <span className="weight-row__value mono">{item.value}%</span>
            </div>
            <div className="weight-row__track" aria-hidden="true">
              <span
                className="weight-row__fill"
                style={{ "--w": `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function Marquee({ items, className = "" }) {
  const group = (hidden) => (
    <div className="marquee__group" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <span className="marquee__item" key={`${item}-${i}`}>
          {item}
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0c.7 6.7 4.6 10.6 12 12-7.4 1.4-11.3 5.3-12 12-.7-6.7-4.6-10.6-12-12C7.4 10.6 11.3 6.7 12 0Z" />
          </svg>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${className}`}>
      <div className="marquee__track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

export function CopyButton({ text, label = "Copy", copiedLabel = "Copied" }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 1800);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard API may be unavailable on file:// or without permission.
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        document.execCommand("copy");
        setCopied(true);
      } catch {
        /* nothing else we can do */
      }
      document.body.removeChild(area);
    }
  };

  return (
    <button
      type="button"
      className={`copy-btn${copied ? " is-copied" : ""}`}
      onClick={copy}
      aria-label={copied ? copiedLabel : label}
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

export function Pill({ children, tone = "default", className = "" }) {
  return (
    <span className={`pill pill--${tone}${className ? ` ${className}` : ""}`}>
      {children}
    </span>
  );
}

export function Dot({ tone = "default" }) {
  return <span className={`dot dot--${tone}`} aria-hidden="true" />;
}
