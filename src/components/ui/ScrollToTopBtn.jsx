import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTopBtn() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollUp = () => window.scrollTo({
    top: 0,
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
  });

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0,  scale: 1 }}
          exit={{    opacity: 0, y: 16, scale: 0.85 }}
          transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
          onClick={scrollUp}
          aria-label="Back to top"
          title="Back to top"
          className="fixed bottom-5 right-5 z-[300] inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full border border-[var(--t-border)] bg-[var(--t-fg)] px-3 sm:px-4 text-[13px] font-medium text-[var(--t-bg)] shadow-lg transition-all hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--t-accent)]"
        >
          <ArrowUp size={16} strokeWidth={2.2} />
          <span className="hidden sm:inline">Back to top</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
