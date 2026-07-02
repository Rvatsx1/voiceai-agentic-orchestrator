export default function ArchSilhouette({ className = "", flip = false }) {
  return (
    <svg
      viewBox="0 0 220 420"
      fill="none"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <g opacity="0.5" stroke="url(#archGrad)" strokeWidth="1">
        <path d="M20 420V140L60 90V420" />
        <path d="M60 420V90L64 60H96L100 90V420" />
        <path d="M100 420V150L140 60L180 150V420" />
        <path d="M140 60V20" />
        <path d="M180 420V180L200 210V420" />
        <line x1="20" y1="420" x2="200" y2="420" />
        <line x1="64" y1="120" x2="96" y2="120" />
        <line x1="64" y1="180" x2="96" y2="180" />
        <line x1="64" y1="240" x2="96" y2="240" />
        <line x1="64" y1="300" x2="96" y2="300" />
        <line x1="110" y1="200" x2="170" y2="200" />
        <line x1="110" y1="260" x2="170" y2="260" />
        <line x1="110" y1="320" x2="170" y2="320" />
      </g>
      <circle cx="140" cy="45" r="3" fill="#D6A876" opacity="0.6" />
      <defs>
        <linearGradient id="archGrad" x1="0" y1="0" x2="0" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#D6A876" stopOpacity="0.6" />
          <stop offset="1" stopColor="#D6A876" stopOpacity="0.05" />
        </linearGradient>
      </defs>
    </svg>
  );
}
