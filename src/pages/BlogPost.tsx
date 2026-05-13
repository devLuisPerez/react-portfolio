import { useParams, Link, Navigate } from 'react-router-dom';
import { data } from '../data';
import { useTheme } from '../hooks/useTheme';
import type { NoteBlock } from '../types';

function Block({ block }: { block: NoteBlock }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 className="text-[22px] font-bold tracking-tight mt-12 mb-4">
          {block.text}
        </h2>
      );
    case 'h3':
      return (
        <h3 className="text-[17px] font-bold tracking-tight mt-8 mb-3">
          {block.text}
        </h3>
      );
    case 'p':
      return (
        <p className="text-[16px] leading-[1.75] text-fg/90 mb-5">
          {block.text}
        </p>
      );
    case 'quote':
      return (
        <blockquote className="border-l-[3px] border-fg pl-5 my-8 text-[17px] leading-relaxed italic text-muted">
          {block.text}
        </blockquote>
      );
    case 'code':
      return (
        <pre className="bg-fg/5 border border-line rounded-sm px-5 py-4 my-6 overflow-x-auto text-[13px] leading-relaxed font-mono">
          <code>{block.text}</code>
        </pre>
      );
    case 'ul':
      return (
        <ul className="list-none mb-5 space-y-2">
          {block.items.map((item, i) => (
            <li key={i} className="flex gap-3 text-[16px] leading-[1.7] text-fg/90">
              <span className="text-muted mt-[2px] shrink-0">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    default:
      return null;
  }
}

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const [theme, , toggleTheme] = useTheme();

  const post = data.notes.find((n) => n.slug === slug);
  if (!post) return <Navigate to="/" replace />;

  const idx = data.notes.findIndex((n) => n.slug === slug);
  const prev = data.notes[idx + 1];
  const next = data.notes[idx - 1];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-14 max-[880px]:px-6 py-3.5 border-b-2 border-line bg-bg text-[11px] uppercase tracking-[0.06em]">
        <Link
          to="/"
          className="flex items-center gap-2 text-muted hover:text-fg transition-colors duration-150"
        >
          <span>←</span>
          <strong className="tracking-[0.02em]">L. PÉREZ DURAN</strong>
        </Link>
        <div className="flex items-center gap-4 text-muted">
          <span className="num">{post.date}</span>
          <span
            className="border border-line px-1.5 py-px text-[10px] tracking-[0.08em] uppercase"
          >
            {post.tag}
          </span>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="kbd cursor-pointer hover:bg-fg hover:text-bg transition-colors duration-150"
          >
            {theme === 'dark' ? '☀' : '☾'}
          </button>
        </div>
      </header>

      {/* Article */}
      <main className="flex-1 px-14 max-[880px]:px-6 py-16 max-w-[720px] mx-auto w-full">
        {/* Meta */}
        <div className="flex items-center gap-4 text-[11px] uppercase tracking-[0.08em] text-muted mb-8">
          <span className="num">{post.date}</span>
          <span>·</span>
          <span>{post.mins} min read</span>
          <span>·</span>
          <span
            className="border border-line px-1.5 py-px text-[10px]"
          >
            {post.tag}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-[clamp(28px,4vw,48px)] font-bold tracking-tighter leading-[1.1] mb-6">
          {post.title}
        </h1>

        {/* Blurb */}
        <p className="text-[17px] text-muted leading-relaxed mb-12 border-b border-line pb-12">
          {post.blurb}
        </p>

        {/* Body */}
        <div>
          {post.body.map((block, i) => (
            <Block key={i} block={block} />
          ))}
        </div>

        {/* Navigation between posts */}
        <div className="mt-16 pt-8 border-t border-line grid grid-cols-2 gap-8 text-[12px] uppercase tracking-[0.08em]">
          <div>
            {prev && (
              <Link
                to={`/blog/${prev.slug}`}
                className="flex flex-col gap-1 text-muted hover:text-fg transition-colors"
              >
                <span>← Previous</span>
                <span className="font-bold normal-case text-[14px] tracking-normal">{prev.title}</span>
              </Link>
            )}
          </div>
          <div className="text-right">
            {next && (
              <Link
                to={`/blog/${next.slug}`}
                className="flex flex-col gap-1 items-end text-muted hover:text-fg transition-colors"
              >
                <span>Next →</span>
                <span className="font-bold normal-case text-[14px] tracking-normal">{next.title}</span>
              </Link>
            )}
          </div>
        </div>

        {/* Back to home */}
        <div className="mt-10 text-center">
          <Link
            to="/"
            className="text-[11px] uppercase tracking-[0.08em] text-muted hover:text-fg transition-colors border-b border-line pb-px"
          >
            ← Back to portfolio
          </Link>
        </div>
      </main>
    </div>
  );
}
