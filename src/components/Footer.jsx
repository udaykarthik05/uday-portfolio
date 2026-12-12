import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-[#D9D7D0] bg-[#F7F6F2] py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <div>
            <p className="font-display text-sm font-semibold tracking-tight text-[#171717] uppercase">
              {personalInfo.fullName}
            </p>
            <p className="mt-1 text-xs text-[#737373]">
              Building intelligent solutions, one project at a time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#737373]">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-[#171717] hover:text-[#6F2632]"
            >
              GitHub
            </a>
            <span aria-hidden="true" className="text-[#D9D7D0]">
              /
            </span>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-[#171717] hover:text-[#6F2632]"
            >
              LinkedIn
            </a>
            <span aria-hidden="true" className="text-[#D9D7D0]">
              /
            </span>
            <a
              href={`mailto:${personalInfo.email}`}
              className="editorial-link text-[#171717] hover:text-[#6F2632]"
            >
              Email
            </a>
          </div>

          <p className="font-mono text-xs text-[#737373]">
            &copy; {currentYear} {personalInfo.fullName}
          </p>
        </div>
      </footer>

      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed right-5 bottom-5 z-40 flex h-10 w-10 items-center justify-center border border-[#D9D7D0] bg-[#F7F6F2] text-[#171717] transition-colors hover:border-[#171717] hover:text-[#6F2632]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </>
  );
}
