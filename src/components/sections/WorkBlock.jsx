import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

/* One piece of selected work: the interface first, then a single quiet line of facts. */
export default function WorkBlock({ project: p, index, wide = false, eager = false }) {
  const statusDot = p.concept ? 'bg-amber-300' : ['Live', 'Shipped'].includes(p.status) ? 'bg-emerald-300' : 'bg-zinc-300';
  return (
    <Link to={`/projects/${p.id}`} aria-label={`View ${p.title} case study`} className="group block rounded-[22px] text-inherit no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--t-accent)]">
      <div className="relative overflow-hidden rounded-[22px] bg-[var(--t-surface)] ring-1 ring-[var(--t-border)] ring-inset">
        <img
          src={p.shot || p.image}
          alt={`${p.title}: ${p.kind}`}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className={`block w-full ${wide ? 'aspect-[16/10] md:aspect-[16/8]' : 'aspect-[16/10]'} object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]`}
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/55 px-3 py-1.5 text-[12px] font-medium text-white shadow-sm backdrop-blur-md">
          <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${statusDot}`} />
          {p.status || (p.concept ? 'Concept' : 'Selected work')}
        </span>
        <span aria-hidden="true" className="absolute right-4 top-4 flex h-10 w-10 translate-y-1 items-center justify-center rounded-full bg-white text-black opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="m-0 text-[19px] md:text-[22px] font-medium tracking-[-0.025em] text-[var(--t-fg)] underline-offset-4 decoration-1 group-hover:underline">{p.title}</h3>
        <span className="shrink-0 text-[13px] text-[var(--t-faint)]">{String(index).padStart(2, '0')}</span>
      </div>
      <p className="mt-1.5 mb-0 max-w-[620px] text-[15px] md:text-[16px] leading-[1.55] text-[var(--t-muted)]">{p.line || p.hook}</p>
      <p className="mt-2 mb-0 text-[13px] text-[var(--t-faint)]">{[p.kind, p.year].filter(Boolean).join(' · ')}</p>
    </Link>
  );
}

/* The rest of the work, as a plain index. On a pointer device the cover follows the cursor. */
export function WorkIndex({ projects }) {
  const [active, setActive] = useState(null);
  const preview = useRef(null);
  const move = (e) => {
    if (preview.current) preview.current.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 110}px, 0)`;
  };
  return (
    <div onMouseMove={move} onMouseLeave={() => setActive(null)}>
      <ul className="m-0 p-0 list-none border-t border-[var(--t-border)]">
        {projects.map((p) => (
          <li key={p.id} className="border-b border-[var(--t-border)]">
            <Link
              to={`/projects/${p.id}`}
              onMouseEnter={() => setActive(p)}
              onFocus={() => setActive(null)}
              className="group grid grid-cols-[1fr_auto] md:grid-cols-[1.1fr_2fr_0.9fr_auto] gap-x-8 gap-y-1 items-baseline py-4 md:py-[18px] text-inherit no-underline transition-[padding] duration-300 md:hover:pl-3"
            >
              <span className="text-[16px] md:text-[18px] font-medium tracking-[-0.01em] text-[var(--t-fg)]">{p.title}</span>
              <span className="hidden md:block text-[15px] text-[var(--t-muted)]">{p.hook}</span>
              <span className="hidden md:block text-[14px] text-[var(--t-faint)]">{p.kind}</span>
              <span className="text-[14px] text-[var(--t-faint)] md:w-[92px] md:text-right">{p.status}</span>
              <span className="md:hidden col-span-2 text-[14.5px] text-[var(--t-muted)]">{p.hook}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div
        ref={preview}
        aria-hidden="true"
        className={`hidden md:block fixed top-0 left-0 z-[150] w-[320px] aspect-[4/3] overflow-hidden rounded-[16px] pointer-events-none shadow-[0_18px_50px_rgba(0,0,0,0.22)] transition-opacity duration-200 ${active ? 'opacity-100' : 'opacity-0'}`}
      >
        {active && <img src={active.image} alt="" className="block w-full h-full object-cover" />}
      </div>
    </div>
  );
}
