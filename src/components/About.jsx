import { motion, useReducedMotion } from 'framer-motion';
import { aboutData, personalInfo } from '../data/portfolio';
import SectionHeader from './SectionHeader';

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-t border-[#D9D7D0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Heading + Specification Table */}
          <div className="lg:col-span-5">
            <SectionHeader
              index="01"
              eyebrow="About"
              title={aboutData.heading}
            />

            <motion.dl
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
              className="divide-y divide-[#D9D7D0] border-y border-[#D9D7D0]"
            >
              {aboutData.infoPanel.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-12 gap-3 py-3.5 text-sm"
                >
                  <dt className="col-span-5 font-mono text-xs tracking-wide text-[#737373] uppercase">
                    {item.label}
                  </dt>
                  <dd className="col-span-7 font-medium text-[#171717]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          {/* Right Column: Editorial Prose */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 lg:pt-1"
          >
            <blockquote className="mb-8 border-l-2 border-[#6F2632] pl-5 font-display text-xl leading-snug font-medium text-[#171717] sm:text-2xl">
              {personalInfo.supportingStatement}
            </blockquote>

            <div className="max-w-[62ch] space-y-5 text-base leading-[1.75] text-[#171717]/85">
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
