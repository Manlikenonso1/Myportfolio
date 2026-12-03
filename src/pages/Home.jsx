import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { allProjects } from '../data/projects';
import WorkBlock, { WorkIndex } from '../components/sections/WorkBlock';

const EMAIL = 'cezeigbo4@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/ezeigbochinonso';

function useNewcastleTime() {
  const fmt = () => new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/London' }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => { const id = setInterval(() => setT(fmt()), 20000); return () => clearInterval(id); }, []);
  return t;
}

const link = 'text-[var(--t-fg)] underline underline-offset-4 decoration-1 decoration-[var(--t-faint)] hover:decoration-[var(--t-fg)] transition-colors';
const action = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[15px] font-medium transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--t-accent)]';

export default function Home() {
  // Lead with shipped work; concepts and independent explorations stay in the full index.
  const order = ['appsatile', 'talstrike', 'lazyzone'];
  const featured = order.map((id) => allProjects.find((p) => p.id === id)).filter(Boolean);
  const rest = allProjects.filter((p) => !order.includes(p.id));
  const time = useNewcastleTime();

  return (
    <div className="w-full bg-[var(--t-bg)] text-[var(--t-fg)]">
      <SEO
        title="Chinonso Ezeigbo · Product Designer"
        description="Portfolio of Chinonso Ezeigbo, a product designer in Newcastle upon Tyne creating clear, useful digital products across web and mobile, from research through design and delivery."
      />

      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <section className="relative overflow-hidden pt-32 sm:pt-40 md:pt-48 pb-14 md:pb-20">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-[var(--t-accent)] opacity-[0.06] blur-3xl md:h-[28rem] md:w-[28rem]" />
          <div className="relative max-w-[1020px]">
            <p className="m-0 mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--t-muted)]">
              <span>Product design</span><span aria-hidden="true" className="text-[var(--t-faint)]">/</span><span>Digital products</span>
            </p>
            <h1 className="m-0 max-w-[1000px] font-['Bricolage_Grotesque'] font-semibold text-[clamp(42px,7.2vw,92px)] leading-[0.99] tracking-[-0.055em] text-[var(--t-fg)]">
              I make complex digital products clear and easy to use.
            </h1>
            <p className="mt-6 md:mt-8 mb-0 max-w-[650px] text-[18px] md:text-[21px] leading-[1.55] text-[var(--t-muted)]">
              I'm Chinonso Ezeigbo. I work across the product journey, from understanding people and shaping ideas to designing and handing off responsive experiences. My computer science and cyber security background helps me make technically complex products easier to understand and use.
            </p>
            <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3">
              <a href="#work" className={`${action} bg-[var(--t-fg)] text-[var(--t-bg)] hover:opacity-85`}>
                Explore selected work <ArrowDownRight size={17} aria-hidden="true" />
              </a>
              <Link to="/contact" className={`${action} border border-[var(--t-border)] text-[var(--t-fg)] hover:border-[var(--t-fg)]`}>
                Get in touch <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 border-t border-[var(--t-border)] pt-5 text-[14px] leading-[1.55]">
            <div className="sm:col-span-2 lg:col-span-1">
              <p className="m-0 text-[var(--t-faint)]">Currently</p>
              <p className="m-0 mt-1 flex items-start gap-2 text-[var(--t-fg)]"><span aria-hidden="true" className="mt-[0.35em] flex h-3 w-3 shrink-0 items-center justify-center rounded-full bg-[var(--t-accent)]/15"><span className="h-2 w-2 rounded-full bg-[var(--t-accent)]" /></span>Lead Product Designer at LazyZoneLabs</p>
            </div>
            <div>
              <p className="m-0 text-[var(--t-faint)]">Availability</p>
              <p className="m-0 mt-1 text-[var(--t-fg)]">Open to product design roles</p>
            </div>
            <div>
              <p className="m-0 text-[var(--t-faint)]">Based in</p>
              <p className="m-0 mt-1 flex items-center gap-1.5 text-[var(--t-fg)]"><MapPin size={14} aria-hidden="true" /> Newcastle upon Tyne <span className="tabular-nums text-[var(--t-faint)]">{time}</span></p>
            </div>
            <div>
              <p className="m-0 text-[var(--t-faint)]">Elsewhere</p>
              <p className="m-0 mt-1 flex flex-wrap gap-x-4 gap-y-1">
                <a href={`mailto:${EMAIL}`} className={link}>Email</a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className={link}>LinkedIn</a>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={link}>CV</a>
              </p>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-24 pt-3">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--t-border)] pb-4 mb-7 md:mb-9">
            <div>
              <p className="m-0 mb-1 text-[13px] uppercase tracking-[0.1em] text-[var(--t-faint)]">Featured case studies</p>
              <h2 className="m-0 text-[25px] md:text-[32px] font-medium tracking-[-0.04em] text-[var(--t-fg)]">Product work</h2>
            </div>
            <span className="text-[14px] text-[var(--t-muted)]">{String(featured.length).padStart(2, '0')} projects</span>
          </div>

          {featured[0] && <div className="mb-12 md:mb-16"><WorkBlock project={featured[0]} index={1} wide eager /></div>}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-12 md:gap-y-16">
            {featured.slice(1).map((p, i) => <WorkBlock key={p.id} project={p} index={i + 2} />)}
          </div>
        </section>

        <section className="pt-20 md:pt-28 pb-8">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--t-border)] pb-4 mb-1">
            <div>
              <p className="m-0 mb-1 text-[13px] uppercase tracking-[0.1em] text-[var(--t-faint)]">More from the studio</p>
              <h2 className="m-0 text-[25px] md:text-[32px] font-medium tracking-[-0.04em] text-[var(--t-fg)]">Explorations & other work</h2>
            </div>
            <Link to="/projects" className={`${link} text-[14px]`}>Browse all {allProjects.length} projects <span aria-hidden="true">↗</span></Link>
          </div>
          <WorkIndex projects={rest} />
        </section>
      </div>
    </div>
  );
}
