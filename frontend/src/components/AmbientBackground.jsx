// A restrained, slow-moving ambient background: three soft copper glows
// drifting behind the content, plus a faint field of "city light" points.
// Pure CSS animation (transform/opacity only) so it stays cheap to render.
const DOTS = Array.from({ length: 26 }).map((_, i) => ({
  id: i,
  top: (i * 37) % 100,
  left: (i * 53) % 100,
  delay: (i % 7) * 0.6,
  duration: 4 + (i % 5),
}));

export default function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
      <div className="absolute inset-0 bg-obsidian-950" />

      <div
        className="orb-a absolute -top-[10%] -left-[10%] h-[45vw] w-[45vw] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(198,141,92,0.16), transparent 70%)" }}
      />
      <div
        className="orb-b absolute top-[10%] right-[-15%] h-[38vw] w-[38vw] rounded-full blur-[100px]"
        style={{ background: "radial-gradient(circle, rgba(214,168,118,0.12), transparent 70%)" }}
      />
      <div
        className="orb-c absolute bottom-[-15%] left-[20%] h-[40vw] w-[40vw] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(166,110,69,0.14), transparent 70%)" }}
      />

      {/* faint city-light dots */}
      {DOTS.map((d) => (
        <span
          key={d.id}
          className="twinkle-dot absolute h-[3px] w-[3px] rounded-full bg-copper-300"
          style={{
            top: `${d.top}%`,
            left: `${d.left}%`,
            animation: `twinkle ${d.duration}s ease-in-out ${d.delay}s infinite`,
          }}
        />
      ))}

      {/* subtle top-down vignette to keep panels readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian-950/40 via-transparent to-obsidian-950/70" />
    </div>
  );
}
