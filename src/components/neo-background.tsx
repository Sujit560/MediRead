// Minimal neo grid background: faint lines, fading radially from the top.
// Pointer-events none and fixed — pure decoration, zero layout impact.

export function NeoBackground() {
  const line = "color-mix(in srgb, hsl(var(--border)) 55%, transparent)";
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
      style={{
        backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
        backgroundSize: "44px 44px",
        maskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 0%, black 30%, transparent 100%)",
      }}
    />
  );
}
