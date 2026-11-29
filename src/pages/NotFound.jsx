import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/ui/SEO';
import { FadeIn } from '../components/ui/FadeIn';

export default function NotFound() {
  return (
    <div className="w-full min-h-[78vh] flex flex-col items-center justify-center px-6 relative overflow-hidden bg-[var(--t-bg)] text-[var(--t-fg)] pt-32 pb-20">
      <SEO title="Page Not Found · Chinonso Ezeigbo" description="The page you are looking for does not exist." />

      <FadeIn className="max-w-[600px] mx-auto text-center relative z-10 flex flex-col items-center">
        <span className="px-4 py-1.5 rounded-full border border-[var(--t-border)] text-[12px] font-medium tracking-[0.12em] text-[var(--t-muted)] uppercase mb-6">
          Error 404
        </span>
        
        <h1 className="font-['Bricolage_Grotesque'] text-[clamp(64px,11vw,128px)] font-semibold tracking-[-0.07em] text-[var(--t-fg)] leading-[0.9] mb-5">
          404
        </h1>
        
        <h2 className="font-['Bricolage_Grotesque'] text-[28px] md:text-[38px] font-medium tracking-[-0.04em] text-[var(--t-fg)] mb-3">
          This page isn’t here.
        </h2>
        
        <p className="text-[16px] md:text-[17px] text-[var(--t-muted)] leading-[1.7] mb-8 max-w-[480px]">
          The link may have changed. Head back to the portfolio and find your way from there.
        </p>
        
        <Link 
          to="/" 
          className="inline-flex min-h-12 items-center gap-2.5 px-5 rounded-full bg-[var(--t-fg)] text-[var(--t-bg)] font-medium text-[14px] hover:opacity-85 transition-all"
        >
          <ArrowLeft size={16} strokeWidth={2} />
          <span>Return to Homepage</span>
        </Link>
      </FadeIn>
    </div>
  );
}
