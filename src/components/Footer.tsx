export function Footer() {
  return (
    <footer className="border-t border-line px-14 max-[880px]:px-6 py-5 flex items-center justify-between gap-8 text-[11px] uppercase tracking-[0.08em] text-muted">
      <span>
        © 2026 Luis María Pérez Durán
        <span className="mx-3">—</span>
        Handcrafted, no frameworks of consequence
      </span>
      <span className="shrink-0 flex items-center gap-3">
        <span>V1.2</span>
        <span>·</span>
        <a
          href="/colophon"
          className="hover:text-fg transition-colors duration-150"
        >
          /colophon
        </a>
        <span>·</span>
        <a
          href="/uses"
          className="hover:text-fg transition-colors duration-150"
        >
          /uses
        </a>
      </span>
    </footer>
  );
}
