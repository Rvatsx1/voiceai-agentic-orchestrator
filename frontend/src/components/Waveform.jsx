export default function Waveform({ active = true, bars = 5, className = "" }) {
  return (
    <div className={`flex items-end gap-[2px] h-3 ${className}`} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={active ? "waveform-bar" : ""}
          style={{
            width: 2,
            height: active ? undefined : 3,
            borderRadius: 2,
            background: "#34D399",
            animationDelay: `${i * 0.11}s`,
          }}
        />
      ))}
    </div>
  );
}
