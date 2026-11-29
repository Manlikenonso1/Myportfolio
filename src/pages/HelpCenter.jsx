import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FadeIn } from '../components/ui/FadeIn';
import SEO from '../components/ui/SEO';

const groups = [
  {
    title: 'Working together',
    items: [
      ['How can we get started?', 'Send me a note about the product, your goals and what you would like help with. We can then arrange a short call to decide whether the work is a good fit.'],
      ['How long does a project take?', 'Timing depends on the scope and the team. I agree the work, review points and delivery dates with you before we begin.'],
      ['How closely will I be involved?', 'I share work at agreed milestones and invite feedback while there is still time to act on it. We can use Figma comments and short walkthroughs to keep decisions clear.'],
      ['What tools do you use?', 'Figma is my main tool for interface design, prototypes and design systems. I adapt communication and project tracking to the tools your team already uses.'],
    ],
  },
  {
    title: 'Process & research',
    items: [
      ['What services do you offer?', 'Product and interface design, design systems, interactive prototypes, user research, usability audits, accessibility and developer handoff.'],
      ['How do you approach design work?', 'I start with the people, goals and constraints around the product. Then I map the important flows, test assumptions early and refine the interface with the team.'],
      ['Do you conduct user research?', 'Yes. Depending on the question, this can include interviews, usability sessions, heuristic reviews and competitor analysis. I make clear what the evidence supports and what still needs testing.'],
    ],
  },
  {
    title: 'Delivery',
    items: [
      ['What do you hand over?', 'The agreed Figma files, prototypes, components, design decisions and implementation notes. The handoff is shaped around what the product team needs to build and maintain the work.'],
      ['Can you support the team after handoff?', 'Yes. I can answer design questions and review builds against the agreed behavior and accessibility details. We can decide the level of support before the work starts.'],
    ],
  },
];

export default function HelpCenter() {
  return (
    <div className="w-full bg-[var(--t-bg)] text-[var(--t-fg)]">
      <SEO
        title="Working Together · Chinonso Ezeigbo"
        description="Answers about product design, research, collaboration, deliverables and working with Chinonso Ezeigbo."
      />

      <div className="max-w-[1040px] mx-auto px-5 md:px-10">
        <section className="pt-32 sm:pt-40 md:pt-48 pb-12 md:pb-16">
          <FadeIn>
            <p className="m-0 mb-5 text-[13px] font-medium uppercase tracking-[0.12em] text-[var(--t-faint)]">Working together</p>
            <h1 className="m-0 max-w-[860px] font-['Bricolage_Grotesque'] text-[clamp(40px,6vw,72px)] font-semibold leading-[1] tracking-[-0.05em]">A few useful things to know.</h1>
            <p className="mt-6 mb-0 max-w-[650px] text-[17px] md:text-[20px] leading-[1.6] text-[var(--t-muted)]">How I approach product design, work with teams and prepare designs for build.</p>
          </FadeIn>
        </section>

        <section aria-label="Frequently asked questions" className="border-t border-[var(--t-border)]">
          {groups.map((group) => (
            <div key={group.title} className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-4 md:gap-12 border-b border-[var(--t-border)] py-8 md:py-10">
              <h2 className="m-0 font-['Bricolage_Grotesque'] text-[22px] md:text-[25px] font-medium tracking-[-0.03em]">{group.title}</h2>
              <div>
                {group.items.map(([question, answer]) => (
                  <details key={question} className="group border-b border-[var(--t-border)] py-5 first:pt-0 last:border-b-0 last:pb-0">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-5 text-[16px] md:text-[18px] font-medium leading-[1.45] text-[var(--t-fg)] marker:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--t-accent)]">
                      {question}
                      <span aria-hidden="true" className="shrink-0 text-[20px] font-normal leading-none text-[var(--t-faint)] transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-4 mb-0 max-w-[660px] pr-8 text-[15px] md:text-[16px] leading-[1.7] text-[var(--t-muted)]">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="py-16 md:py-20">
          <FadeIn className="flex flex-col gap-6 border-t border-[var(--t-border)] pt-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="m-0 mb-3 text-[13px] font-medium uppercase tracking-[0.1em] text-[var(--t-faint)]">Still have a question?</p>
              <h2 className="m-0 font-['Bricolage_Grotesque'] text-[clamp(30px,4vw,48px)] font-medium leading-[1.05] tracking-[-0.04em]">Let’s talk about the work.</h2>
            </div>
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--t-fg)] px-5 text-[14px] font-medium text-[var(--t-bg)] hover:opacity-85">Contact me <ArrowUpRight size={15} /></Link>
          </FadeIn>
        </section>
      </div>
    </div>
  );
}
