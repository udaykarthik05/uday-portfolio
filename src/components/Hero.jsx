import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { personalInfo } from '../data/portfolio';
import AssetPlaceholder from './AssetPlaceholder';

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section
      id="hero"
      className="pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Typographic Introduction */}
          <div className="lg:col-span-7 lg:pt-4">
            <motion.div
              {...fadeUp(0)}
              className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] text-[#737373] uppercase"
            >
              <span className="inline-flex items-center gap-2 text-[#171717]">
                <span className="h-1.5 w-1.5 bg-[#6F2632]" aria-hidden="true" />
                {personalInfo.identity}
              </span>
              <span aria-hidden="true">/</span>
              <span>{personalInfo.shortLocation}</span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.06)}
              className="font-display text-4xl font-semibold tracking-[-0.035em] text-[#171717] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]"
            >
              Engineering Intelligence.
              <br />
              <span className="text-[#6F2632]">Building What&apos;s Next.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.12)}
              className="mt-6 font-mono text-xs tracking-wide text-[#737373] sm:text-sm"
            >
              {personalInfo.headline}
            </motion.p>

            <motion.p
              {...fadeUp(0.18)}
              className="mt-6 max-w-xl text-base leading-[1.75] text-[#171717]/85 sm:text-lg"
            >
              {personalInfo.heroDescription}
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              {...fadeUp(0.24)}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 bg-[#171717] px-6 py-3 text-sm font-medium text-[#F7F6F2] transition-colors hover:bg-[#6F2632]"
              >
                Explore My Projects
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="editorial-link py-1 text-sm font-medium text-[#171717] hover:text-[#6F2632]"
              >
                Get In Touch
              </a>
            </motion.div>

            {/* Direct Editorial Links */}
            <motion.div
              {...fadeUp(0.3)}
              className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#D9D7D0] pt-6 text-sm text-[#737373]"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-[#171717] hover:text-[#6F2632]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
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
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-[#D9D7D0]">
                /
              </span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="editorial-link text-[#171717] hover:text-[#6F2632]"
              >
                {personalInfo.email}
              </a>
            </motion.div>
          </div>

          {/* Natural Rectangular Portrait */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
          >
            <AssetPlaceholder
              src={personalInfo.profilePhoto.src}
              alt={personalInfo.profilePhoto.alt}
              title="Portrait Placeholder"
              subtitle="Natural 4:5 portrait"
              replacePath={personalInfo.profilePhoto.replacePath}
              aspectClass="aspect-[4/5]"
              caption={personalInfo.profilePhoto.caption}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
