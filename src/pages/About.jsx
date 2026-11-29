import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { FadeIn } from '../components/ui/FadeIn';
import SEO from '../components/ui/SEO';

const experience = [
  { role: 'Lead Product Designer (Contract)', place: 'LazyZoneLabs', dates: 'Feb 2026 to present', text: 'LazyZoneLabs is an AI studio for YouTube creators. I led the design of the product from first concept to launch. It is shaped around projects, so one video moves from script to voiceover, images and the editor. I also built its design system in light and dark.' },
  { role: 'Freelance Product Designer', place: 'Self-employed', dates: 'Feb 2026 to present', text: 'Design work for small businesses alongside my main role. Two live sites so far: the Nikos Farm online shop and the Cook by Ugo ordering site.' },
  { role: 'Product Designer', place: 'Appsatile Ltd', dates: 'Mar 2023 to Feb 2026', text: 'Contract until Nov 2025, then part-time. End-to-end product design across a B2B workspace: owned Cabinet (file management), co-led Studio research, co-built the design system used by three squads and the 868-icon library, and cut handoff time by about 50%. Sole designer through the rebrand.', link: ['/projects/appsatile', 'See the design system'] },
  { role: 'Product Designer (Contract)', place: 'Talstrike', dates: 'Jul 2024 to Dec 2024', text: 'Took a 0 to 1 sports scouting platform from prototype to launch on iOS, Android and web. Designed the AI athlete search and role-based navigation for 4 account types, and set V2 priorities that led to an 85% increase in sign-ups.' },
  { role: 'UI/UX Designer (Part-time)', place: 'Modtech Ltd', dates: 'Mar 2022 to Mar 2023', text: 'Responsive web interfaces, landing pages and prototypes for client projects, with navigation simplified through heuristic evaluations.' },
  { role: 'User Experience Designer', place: 'Cloudnet IQ Labs', dates: 'Nov 2020 to Mar 2022', text: 'Information architecture, personas, sitemaps, user interviews and usability audits for web products, with design QA alongside engineers.' },
];
const education = [
  { role: 'MSc in Cyber Security', place: 'Aston University, Birmingham', dates: 'Completed Oct 2026', text: 'Digital system security, threat modelling, authentication flows, and building secure systems people can actually use.', link: ['/projects/keel', 'See it applied in Keel'] },
  { role: 'BSc in Computer Science (2:1)', place: 'Adeleke University, Nigeria', text: 'Software engineering, computational logic, web development and human-computer interaction.' },
];
const strengths = [
  ['Design systems', 'Tokens, components and icon libraries that designers and developers both trust.'],
  ['Security UX', 'Sign-in, recovery and reporting flows written in plain words.'],
  ['Research and audits', 'I log what is broken before I draw anything new.'],
  ['Developer handoff', 'Names and specs that match the code, so handoff is not a meeting.'],
  ['Prototyping', 'Clickable prototypes that run a whole journey, not a single screen.'],
  ['Accessibility', 'Designed to WCAG 2.1 AA and 2.2 from the start, with contrast, focus and target sizes decided in the system.'],
];

const h2 = "font-['Geist'] text-[24px] md:text-[28px] font-medium tracking-[-0.02em] text-[var(--t-fg)] m-0 mb-2";
const inlineLink = "text-[var(--t-fg)] underline underline-offset-4 decoration-[var(--t-border)] hover:decoration-[var(--t-accent)]";

function Row({ item }) {
  return (
    <FadeIn>
      <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-2 md:gap-10 py-6 border-t border-[var(--t-border)]">
        <div>
          <div className="text-[15px] font-medium text-[var(--t-fg)]">{item.place}</div>
          {item.dates && <div className="text-[14px] text-[var(--t-faint)] mt-1">{item.dates}</div>}
        </div>
        <div>
          <h3 className="font-['Geist'] text-[19px] md:text-[20px] font-medium leading-[1.25] text-[var(--t-fg)] m-0 mb-2">{item.role}</h3>
          <p className="text-[16px] leading-[1.65] text-[var(--t-muted)] m-0">{item.text}</p>
          {item.link && (
            <Link to={item.link[0]} className={`inline-flex items-center gap-1.5 mt-3 text-[15px] font-semibold ${inlineLink}`}>
              {item.link[1]} <ArrowUpRight size={15} />
            </Link>
          )}
        </div>
      </div>
    </FadeIn>
  );
}

export default function About() {
  return (
    <div className="w-full bg-[var(--t-bg)] text-[var(--t-fg)] transition-colors duration-300">
      <SEO
        title="About · Chinonso Ezeigbo"
        description="Chinonso Ezeigbo is a product designer in Newcastle upon Tyne, designing useful digital products and design systems from research through delivery."
      />

      <div className="max-w-[920px] mx-auto px-6">

        {/* INTRO */}
        <section className="pt-32 md:pt-44 pb-16 md:pb-20">
          <FadeIn className="grid grid-cols-1 md:grid-cols-[1fr_220px] gap-10 md:gap-14 items-start">
            <div>
              <p className="text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--t-faint)] m-0 mb-4">About me</p>
              <h1 className="font-['Bricolage_Grotesque'] text-[clamp(38px,5vw,62px)] font-semibold tracking-[-0.05em] leading-[1.02] text-[var(--t-fg)] m-0 mb-6">
                A product designer with a security degree.
              </h1>
              <div className="max-w-[600px] flex flex-col gap-4 text-[17px] md:text-[18px] leading-[1.65] text-[var(--t-muted)]">
                <p className="m-0">I'm Chinonso Ezeigbo. I design the parts of software that get complicated: dense workflows, AI-assisted decisions and security-sensitive journeys.</p>
                <p className="m-0">Over 5+ years I've worked across B2B SaaS, mobile products and <Link to="/projects/appsatile" className={inlineLink}>design systems</Link>, partnering with product and engineering teams to make complex services easier to understand and use.</p>
                <p className="m-0">I'm based in Newcastle upon Tyne and open to roles across the UK: remote, hybrid or on-site.</p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/projects" className="inline-flex min-h-11 items-center justify-center rounded-full bg-[var(--t-fg)] px-5 text-[14px] font-medium text-[var(--t-bg)] hover:opacity-85">Explore my work <ArrowUpRight size={15} className="ml-2" /></Link>
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full border border-[var(--t-border)] px-5 text-[14px] font-medium text-[var(--t-fg)] hover:border-[var(--t-fg)]">View CV</a>
              </div>
            </div>
            <img src="/profile.jpg" alt="Chinonso Ezeigbo" className="order-first md:order-last w-[140px] h-[140px] md:w-full md:h-auto md:aspect-[4/5] object-cover object-[center_20%] border border-[var(--t-border)] bg-[var(--t-surface)] transition-[border-radius] duration-300" style={{ borderRadius: 'var(--t-radius-lg)' }} />
          </FadeIn>

          <FadeIn className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12 pt-8 border-t border-[var(--t-border)]">
            {[['5+', 'years designing products'], ['3', 'years in-house on one B2B product'], ['MSc', 'Cyber Security, Aston University']].map(([v, l]) => (
              <div key={l}>
                <div className="font-['Geist'] text-[32px] md:text-[44px] font-medium tracking-[-0.03em] leading-none text-[var(--t-fg)] mb-2">{v}</div>
                <div className="text-[14px] md:text-[15px] leading-[1.45] text-[var(--t-muted)]">{v === 'MSc' ? 'Cyber Security · completed 2026' : l}</div>
              </div>
            ))}
          </FadeIn>
        </section>

        {/* EXPERIENCE */}
        <section>
          <FadeIn><h2 className={h2}>Experience</h2></FadeIn>
          <div className="mt-4">{experience.map((item) => <Row key={item.place} item={item} />)}</div>
        </section>

        {/* EDUCATION */}
        <section className="mt-20 md:mt-24">
          <FadeIn><h2 className={h2}>Education</h2></FadeIn>
          <div className="mt-4">{education.map((item) => <Row key={item.role} item={item} />)}</div>
        </section>

        {/* STRENGTHS */}
        <section className="mt-20 md:mt-24">
          <FadeIn><h2 className={h2}>What I bring to a team</h2></FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 mt-4">
            {strengths.map(([title, text], i) => (
              <FadeIn key={title} delay={Math.min(i, 5) * 0.04}>
                <div className="py-5 border-t border-[var(--t-border)] h-full">
                  <h3 className="font-['Geist'] text-[18px] font-medium text-[var(--t-fg)] m-0 mb-1.5">{title}</h3>
                  <p className="text-[15.5px] leading-[1.6] text-[var(--t-muted)] m-0">{text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        <div className="h-24 md:h-32" />
      </div>
    </div>
  );
}
