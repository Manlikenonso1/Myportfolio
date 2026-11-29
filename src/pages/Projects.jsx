import { useState } from 'react';
import WorkBlock, { WorkIndex } from '../components/sections/WorkBlock';
import SEO from '../components/ui/SEO';
import { allProjects } from '../data/projects';

const categoryFilters = [
  { id: 'all', label: 'All' },
  { id: 'design-systems', label: 'Design systems' },
  { id: 'saas', label: 'SaaS and web apps' },
  { id: 'ai', label: 'AI products' },
  { id: 'ecommerce', label: 'E-commerce' },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('all');
  const filtered = activeCategory === 'all' ? allProjects : allProjects.filter(p => p.categories.includes(activeCategory));
  const featured = filtered.filter(p => p.featured);
  const more = filtered.filter(p => !p.featured);

  return (
    <div className="w-full bg-[var(--t-bg)] text-[var(--t-fg)] transition-colors duration-300 min-h-screen">
      <SEO
        title="Projects · Chinonso Ezeigbo"
        description="Case studies in design systems, B2B SaaS, AI products and security UX by Chinonso Ezeigbo, Product Designer."
      />

      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <section className="pt-32 md:pt-44 pb-10 md:pb-14">
          <p className="m-0 mb-4 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--t-faint)]">Selected work · 2020–2026</p>
          <h1 className="m-0 font-['Bricolage_Grotesque'] font-semibold text-[clamp(38px,6vw,76px)] leading-[1] tracking-[-0.05em] text-[var(--t-fg)] max-w-[900px]">
            Products, systems and the decisions behind them.
          </h1>
          <p className="mt-5 mb-0 max-w-[650px] text-[17px] md:text-[19px] leading-[1.6] text-[var(--t-muted)]">
            Four in-depth case studies, followed by smaller projects and concepts. Each project is labelled by what happened after the design work.
          </p>

          <div className="flex flex-wrap items-center gap-2 mt-8 text-[14px]" role="group" aria-label="Filter projects">
            {categoryFilters.map(cat => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`min-h-10 rounded-full border px-4 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--t-accent)] ${active ? 'border-[var(--t-fg)] bg-[var(--t-fg)] text-[var(--t-bg)]' : 'border-[var(--t-border)] text-[var(--t-muted)] hover:border-[var(--t-fg)] hover:text-[var(--t-fg)]'}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {featured.length > 0 && (
          <section>
            <div className="flex items-baseline justify-between pb-4 text-[14px] text-[var(--t-faint)]">
              <h2 className="m-0 text-[14px] font-normal text-[var(--t-faint)]">Case studies</h2>
              <span className="tabular-nums">{String(featured.length).padStart(2, '0')}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
              {featured.map((p, i) => <WorkBlock key={p.id} project={p} index={i + 1} eager={i < 2} />)}
            </div>
          </section>
        )}

        {more.length > 0 && (
          <section className="pt-20 md:pt-28 pb-8">
            <div className="flex items-baseline justify-between pb-4 text-[14px] text-[var(--t-faint)]">
              <h2 className="m-0 text-[14px] font-normal text-[var(--t-faint)]">More work</h2>
              <span className="tabular-nums">{String(more.length).padStart(2, '0')}</span>
            </div>
            <WorkIndex projects={more} />
          </section>
        )}
      </div>
    </div>
  );
}
