import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn } from '../components/ui/FadeIn';
import SEO from '../components/ui/SEO';

const services = [
  {
    title: 'Product strategy & interface design',
    description: 'Map complex workflows and shape clear screens, states and navigation around what people need to do.',
    image: '/lazyzone-6.webp',
    alt: 'LazyZone image and video creation workspace interface',
    link: '/services/ux-strategy',
    linkLabel: 'How I approach product design',
  },
  {
    title: 'Design systems',
    description: 'Build tokens, components and guidance that help design and engineering teams work from the same source.',
    image: '/appsatile-6.webp',
    alt: 'Appsatile design system colour foundations and semantic brand tokens',
    link: '/services/design-systems',
    linkLabel: 'How I build design systems',
  },
  {
    title: 'Prototyping & motion',
    description: 'Make important journeys tangible with realistic interactions, transitions and useful loading, empty and error states.',
    image: '/talstrike-shipped.webp',
    alt: 'Talstrike mobile product screens for onboarding, discovery and social features',
    video: '/talstrike-service-motion.mp4',
    poster: '/talstrike-motion-strike-poster.webp',
    link: '/services/interactive-motion',
    linkLabel: 'How I prototype interactions',
  },
  {
    title: 'Research & usability audits',
    description: 'Find friction through interviews, heuristic reviews and accessibility checks, then turn findings into a clear priority list.',
    image: '/keel-10.webp',
    alt: 'Keel usability research plan with interviews, a fake-request test and an IT admin review',
    link: '/services/user-research',
    linkLabel: 'How I investigate user needs',
  },
  {
    title: 'Developer handoff & accessibility',
    description: 'Document responsive behavior, component states and accessible interactions in terms a product team can build.',
    image: '/appsatile-28.webp',
    alt: 'Appsatile design system accessibility requirements for keyboard focus and contrast',
    link: '/services/developer-handoff',
    linkLabel: 'How I prepare designs for build',
  },
];

const textLink = 'inline-flex min-h-11 items-center gap-2 text-[14px] font-medium text-[var(--t-fg)] underline underline-offset-4 decoration-[var(--t-border)] hover:decoration-[var(--t-accent)]';

export default function Services() {
  return (
    <div className="w-full bg-[var(--t-bg)] text-[var(--t-fg)]">
      <SEO
        title="Services · Chinonso Ezeigbo"
        description="Product design across B2B SaaS, design systems, AI products, research, prototyping and accessible developer handoff."
      />

      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <section className="pt-32 sm:pt-40 md:pt-48 pb-14 md:pb-20">
          <FadeIn>
            <p className="m-0 mb-5 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--t-faint)]">How I can help</p>
            <h1 className="m-0 max-w-[920px] font-['Bricolage_Grotesque'] text-[clamp(40px,6.2vw,78px)] font-semibold leading-[1] tracking-[-0.05em] text-[var(--t-fg)]">
              Product design for software with a lot going on.
            </h1>
            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <p className="m-0 max-w-[660px] text-[17px] md:text-[20px] leading-[1.6] text-[var(--t-muted)]">
                I work across the product journey: understanding the problem, shaping the experience, and helping teams build it clearly.
              </p>
              <Link to="/contact" className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--t-fg)] px-5 text-[14px] font-medium text-[var(--t-bg)] transition-opacity hover:opacity-85">
                Discuss a project <ArrowUpRight size={16} />
              </Link>
            </div>
          </FadeIn>
        </section>

        <section aria-label="Product design capabilities" className="border-t border-[var(--t-border)]">
          {services.map((service, i) => (
            <FadeIn key={service.title}>
              <article className="grid grid-cols-1 items-center gap-7 border-b border-[var(--t-border)] py-8 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.8fr)] md:gap-12 md:py-12 lg:py-14">
                <div className={i % 2 ? 'md:order-2' : ''}>
                  <p className="m-0 mb-4 text-[13px] tabular-nums text-[var(--t-faint)]">0{i + 1} / 05</p>
                  <h2 className="m-0 max-w-[650px] font-['Bricolage_Grotesque'] text-[clamp(26px,3.1vw,40px)] font-medium leading-[1.08] tracking-[-0.04em] text-[var(--t-fg)]">{service.title}</h2>
                  <p className="mt-4 mb-3 max-w-[600px] text-[16px] md:text-[18px] leading-[1.65] text-[var(--t-muted)]">{service.description}</p>
                  <Link to={service.link} className={textLink}>{service.linkLabel} <ArrowUpRight size={15} /></Link>
                </div>
                <div className={`overflow-hidden rounded-[18px] bg-[var(--t-surface)] ring-1 ring-inset ring-[var(--t-border)] ${i % 2 ? 'md:order-1' : ''}`}>
                  {service.video ? (
                    <video
                      src={service.video}
                      poster={service.poster}
                      aria-label="Talstrike interactive prototype showing the home feed and player highlight interaction"
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                      className="block aspect-[16/10] w-full bg-[var(--t-surface)] object-contain"
                    />
                  ) : (
                    <img src={service.image} alt={service.alt} loading="lazy" decoding="async" className="block aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.02]" />
                  )}
                </div>
              </article>
            </FadeIn>
          ))}
        </section>

        <section className="py-20 md:py-28">
          <FadeIn className="flex flex-col gap-6 border-t border-[var(--t-border)] pt-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="m-0 mb-3 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--t-faint)]">Start with the work</p>
              <h2 className="m-0 max-w-[700px] font-['Bricolage_Grotesque'] text-[clamp(32px,4.5vw,56px)] font-medium leading-[1.05] tracking-[-0.045em]">See how these capabilities come together.</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/projects" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[var(--t-border)] px-5 text-[14px] font-medium text-[var(--t-fg)] hover:border-[var(--t-fg)]">View projects <ArrowUpRight size={15} /></Link>
              <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--t-fg)] px-5 text-[14px] font-medium text-[var(--t-bg)] hover:opacity-85">Get in touch <ArrowUpRight size={15} /></Link>
            </div>
          </FadeIn>
        </section>
      </div>
    </div>
  );
}
