import { useParams, Link } from 'react-router-dom';
import { FadeIn } from '../components/ui/FadeIn';
import SEO from '../components/ui/SEO';

const serviceData = {
  'ux-strategy': {
    title: "Product Strategy & Interface Design",
    headline: "Designing clean, intuitive digital products people actually enjoy using.",
    eyebrow: "Product Strategy & UX Design",
    image: "/lazyzone-6.webp",
    overview: "Good design is about more than making things look pretty. If people get confused or struggle to complete simple tasks, the product fails. I design clear, straightforward interfaces that guide users smoothly toward what they came to do.",
    description: "I look at the whole picture, from the first screen someone lands on to the moment they finish what they set out to do. Along the way, I identify where people hesitate or drop off and simplify each step until the experience feels effortless.",
    phases: [
      {
        num: "01",
        title: "Discovery & Research",
        desc: "I start by understanding your audience and your goals. We look at where users get stuck today, what competitors are doing well, and what a winning experience needs to look like."
      },
      {
        num: "02",
        title: "Structure & Flow",
        desc: "Organizing the app's structure so navigation feels natural. We map out pages, menus, and user journeys before getting caught up in visual details."
      },
      {
        num: "03",
        title: "Wireframes & Layouts",
        desc: "Creating screen-by-screen layouts to test content priority, button placement, and overall balance so we are confident in the layout before finalising colours and typography."
      },
      {
        num: "04",
        title: "Interactive Prototyping",
        desc: "Connecting screens into clickable prototypes to test the flow with real people, catch rough edges early, and validate decisions before writing code."
      }
    ]
  },
  'design-systems': {
    title: "Design Systems & Brand Standards",
    headline: "Consistent visual systems that help teams design and build faster.",
    eyebrow: "Design Systems & Component Libraries",
    image: "/appsatile-6.webp",
    overview: "As products grow, keeping screens consistent and code clean gets harder. I build structured, reusable design systems in Figma and code so your team can roll out new features without reinventing the wheel each time.",
    description: "Every button, form field, and colour token is organised with clear rules and auto-layout. Designers and developers stay on the same page, handoffs become painless, and your product stays visually cohesive.",
    phases: [
      {
        num: "01",
        title: "Core Foundations",
        desc: "Setting up the essentials: responsive grids, accessible colour palettes, readable type scales, and spacing rules that hold everything together."
      },
      {
        num: "02",
        title: "Component Library",
        desc: "Crafting flexible UI components (buttons, inputs, dropdowns, modal cards, and banners) with support for light and dark modes."
      },
      {
        num: "03",
        title: "Design Tokens & Variables",
        desc: "Translating styles into structured tokens (colours, spacing, typography) that match your front-end code (CSS, Tailwind, or React variables)."
      },
      {
        num: "04",
        title: "Documentation & Handoff",
        desc: "Writing clear usage guidelines and component states so engineers know exactly how pieces fit together and when to use them."
      }
    ]
  },
  'interactive-motion': {
    title: "Interactive Prototyping & Motion",
    headline: "Polished animations and prototypes that make products feel responsive and alive.",
    eyebrow: "Prototyping & Motion Design",
    image: "/talstrike-shipped.webp",
    video: "/talstrike-service-motion.mp4",
    poster: "/talstrike-motion-strike-poster.webp",
    overview: "The difference between a good product and a great one often comes down to how it feels to touch and click. I design smooth micro-interactions, transitions, and realistic prototypes that give software character.",
    description: "From hover states and button taps to page transitions, subtle motion provides immediate feedback and guides user attention naturally, making the whole interface feel effortless.",
    phases: [
      {
        num: "01",
        title: "Micro-Interactions",
        desc: "Designing clear states for interactive elements: hovers, active presses, loading spinners, and success confirmations."
      },
      {
        num: "02",
        title: "Screen & Modal Transitions",
        desc: "Adding smooth transitions when opening drawers, expanding accordions, switching tabs, or navigating between pages."
      },
      {
        num: "03",
        title: "Interactive Prototypes",
        desc: "Building clickable prototypes that behave like real software so stakeholders and users can experience flows before development begins."
      },
      {
        num: "04",
        title: "Developer Handoff & Motion Specs",
        desc: "Supplying exact easing curves, durations, and CSS/Framer Motion specs so developers can implement animations without guessing."
      }
    ]
  },
  'user-research': {
    title: "User Research & Usability Audits",
    headline: "Uncovering real user behavior and diagnosing friction to drive confident decisions.",
    eyebrow: "User Research & Usability Audits",
    image: "/keel-10.webp",
    overview: "Building features based on guesswork leads to expensive rework and low user retention. I analyze how real people navigate your product, identifying where they hesitate, stumble, or abandon critical flows.",
    description: "Through targeted user interviews, behavioral analytics, and heuristic audits, I replace assumptions with objective insights—giving your team a prioritized action plan to boost conversions and task completion rates.",
    phases: [
      {
        num: "01",
        title: "Heuristic & Flow Audit",
        desc: "Systematic evaluation of your existing application against recognized usability heuristics, flagging interface inconsistencies, cognitive overload, and navigation dead-ends."
      },
      {
        num: "02",
        title: "User Interviews & Behavioral Sessions",
        desc: "Moderated user sessions and qualitative interviews to uncover emotional friction, unspoken user goals, and the mental models driving decision-making."
      },
      {
        num: "03",
        title: "Journey Mapping & Friction Logging",
        desc: "Mapping end-to-end paths with severity-rated friction points, drop-off rates, and task duration metrics to pinpoint where users lose momentum."
      },
      {
        num: "04",
        title: "Actionable Findings & Product Roadmap",
        desc: "A prioritized findings deck with concrete UX solutions, wireframe recommendations, and measurable benchmarks ready for immediate product backlog execution."
      }
    ]
  },
  'developer-handoff': {
    title: "Developer Handoff & Accessibility",
    headline: "Production-ready design specs and accessible standards engineers love to build.",
    eyebrow: "Engineering Alignment & Accessibility",
    image: "/appsatile-28.webp",
    overview: "A great design is only as good as what actually ships to users. I bridge the gap between design and engineering by delivering meticulous Figma specs, design token architectures, and strict accessibility standards.",
    description: "I ensure engineers never have to guess spacing, responsive behaviors, or edge cases. With WCAG compliance built into typography, colour contrast, and interactive focus states, your product ships cleanly, on time, and accessible to everyone.",
    phases: [
      {
        num: "01",
        title: "Design Tokens & Naming Architecture",
        desc: "Structured variables for colour palettes, typography scales, spacing units, and radius values that map 1:1 with CSS, Tailwind, or styled-components."
      },
      {
        num: "02",
        title: "Interactive Specs & Edge Cases",
        desc: "Comprehensive screen states for every element—default, hover, focus, active, disabled, loading, empty states, and responsive breakpoints across mobile, tablet, and desktop."
      },
      {
        num: "03",
        title: "WCAG Accessibility Verification",
        desc: "Validating colour contrast ratios (minimum 4.5:1 / 7:1 for AAA), keyboard tab sequences, screen reader ARIA labels, and tap target sizing for full compliance."
      },
      {
        num: "04",
        title: "Engineering Sync & QA Pairing",
        desc: "Direct handoff walkthrough with frontend engineers and continuous visual QA during staging to ensure the deployed code matches the design pixel-for-pixel."
      }
    ]
  }
};

export default function ServiceDetails() {
  const { id } = useParams();
  const activeService = serviceData[id] || serviceData['ux-strategy'];
  const relatedServices = [
    { slug: 'ux-strategy', title: 'Product design' },
    { slug: 'design-systems', title: 'Design systems' },
    { slug: 'interactive-motion', title: 'Prototyping & motion' },
    { slug: 'user-research', title: 'Research & audits' },
    { slug: 'developer-handoff', title: 'Handoff & accessibility' },
  ];

  return (
    <div className="w-full bg-[var(--t-bg)] text-[var(--t-fg)]">
      <SEO
        title={`${activeService.title} · Chinonso Ezeigbo`}
        description={activeService.headline}
      />

      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <section className="pt-32 sm:pt-40 md:pt-48 pb-12 md:pb-16">
          <FadeIn>
            <div className="flex items-center gap-3 text-[13px] text-[var(--t-faint)] mb-8">
              <Link to="/services" className="underline-offset-4 hover:text-[var(--t-fg)] hover:underline">Capabilities</Link>
              <span aria-hidden="true">/</span>
              <span>{activeService.eyebrow}</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-8 md:gap-14 items-center">
              <div>
                <p className="m-0 mb-4 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--t-faint)]">Product design capability</p>
                <h1 className="m-0 font-['Bricolage_Grotesque'] text-[clamp(38px,5.5vw,68px)] font-semibold leading-[1] tracking-[-0.05em]">{activeService.title}</h1>
                <p className="mt-6 mb-0 max-w-[640px] text-[18px] md:text-[21px] leading-[1.55] text-[var(--t-muted)]">{activeService.headline}</p>
              </div>
              <div className="overflow-hidden rounded-[20px] bg-[var(--t-surface)] ring-1 ring-inset ring-[var(--t-border)]">
                {activeService.video ? (
                  <video
                    src={activeService.video}
                    poster={activeService.poster}
                    aria-label="Talstrike interactive prototype showing the home feed and player highlight interaction"
                    autoPlay
                    muted
                    loop
                    playsInline
                    controls
                    preload="metadata"
                    className="block aspect-[4/3] w-full bg-[var(--t-surface)] object-contain"
                  />
                ) : (
                  <img src={activeService.image} alt={`${activeService.title} example`} className="block aspect-[4/3] w-full object-cover" />
                )}
              </div>
            </div>
          </FadeIn>
        </section>

        <section className="border-t border-[var(--t-border)] py-12 md:py-16">
          <FadeIn className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-6 md:gap-12">
            <div>
              <p className="m-0 mb-2 text-[13px] uppercase tracking-[0.1em] text-[var(--t-faint)]">The approach</p>
              <h2 className="m-0 font-['Bricolage_Grotesque'] text-[28px] md:text-[34px] font-medium tracking-[-0.04em]">From question to build.</h2>
            </div>
            <div className="max-w-[760px] space-y-5 text-[16px] md:text-[18px] leading-[1.7] text-[var(--t-muted)]">
              <p className="m-0">{activeService.overview}</p>
              <p className="m-0">{activeService.description}</p>
            </div>
          </FadeIn>

          <div className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
            {activeService.phases.map((phase) => (
              <FadeIn key={phase.num} className="border-t border-[var(--t-border)] pt-5">
                <p className="m-0 mb-4 text-[13px] tabular-nums text-[var(--t-faint)]">{phase.num} / 04</p>
                <h3 className="m-0 font-['Bricolage_Grotesque'] text-[22px] md:text-[26px] font-medium tracking-[-0.03em]">{phase.title}</h3>
                <p className="mt-3 mb-0 max-w-[540px] text-[15px] md:text-[16px] leading-[1.65] text-[var(--t-muted)]">{phase.desc}</p>
              </FadeIn>
            ))}
          </div>
        </section>

        <section className="border-t border-[var(--t-border)] py-12 md:py-16">
          <p className="m-0 mb-5 text-[13px] font-medium uppercase tracking-[0.1em] text-[var(--t-faint)]">More capabilities</p>
          <div className="flex flex-wrap gap-2.5">
            {relatedServices.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                aria-current={id === service.slug ? 'page' : undefined}
                className={`inline-flex min-h-10 items-center rounded-full border px-4 text-[13px] no-underline transition-colors ${id === service.slug ? 'border-[var(--t-fg)] bg-[var(--t-fg)] text-[var(--t-bg)]' : 'border-[var(--t-border)] text-[var(--t-muted)] hover:border-[var(--t-fg)] hover:text-[var(--t-fg)]'}`}
              >
                {service.title}
              </Link>
            ))}
          </div>
        </section>

        <section className="py-16 md:py-24">
          <FadeIn className="rounded-[22px] border border-[var(--t-border)] bg-[var(--t-surface)] p-7 sm:p-10 md:p-14">
            <p className="m-0 mb-3 text-[13px] font-medium uppercase tracking-[0.1em] text-[var(--t-faint)]">Make it concrete</p>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-[700px]">
                <h2 className="m-0 font-['Bricolage_Grotesque'] text-[clamp(30px,4.2vw,52px)] font-medium leading-[1.05] tracking-[-0.045em]">See what this looks like in practice.</h2>
                <p className="mt-4 mb-0 text-[16px] md:text-[18px] leading-[1.6] text-[var(--t-muted)]">Browse the case studies, or get in touch to talk through the problem you’re working on.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link to="/projects" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[var(--t-border)] px-5 text-[14px] font-medium text-[var(--t-fg)] hover:border-[var(--t-fg)]">View projects</Link>
                <Link to="/contact" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--t-fg)] px-5 text-[14px] font-medium text-[var(--t-bg)] hover:opacity-85">Get in touch</Link>
              </div>
            </div>
          </FadeIn>
        </section>
      </div>
    </div>
  );
}
