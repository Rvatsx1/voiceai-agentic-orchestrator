function LinkedInMark({ size = 13 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.11 20.45H3.56V9h3.55v11.45z" />
    </svg>
  );
}

export default function CreditFooter() {
  return (
    <footer className="relative z-10 mx-auto max-w-[1500px] px-5 sm:px-8 py-8">
      <div className="flex items-center justify-center gap-2 text-[11px] tracking-[0.08em] text-ink-700">
        <span>Developed by Raghav Vats</span>
        <span className="text-ink-700/60">&middot;</span>
        <a
          href="https://www.linkedin.com/in/raghavvvats/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-ink-700 transition-colors hover:text-copper-300"
        >
          <LinkedInMark />
          LinkedIn
        </a>
      </div>
    </footer>
  );
}
