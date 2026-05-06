export function FadeIn({ children, className = '' }) {
  return <div className={`fade-in ${className}`}>{children}</div>;
}

export function SlideUp({ children, className = '' }) {
  return <div className={`slide-up ${className}`}>{children}</div>;
}

export function GlowPulse({ children, className = '' }) {
  return <div className={`glow-pulse ${className}`}>{children}</div>;
}
