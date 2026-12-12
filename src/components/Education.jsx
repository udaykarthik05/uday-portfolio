import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  certificationsData,
  educationData,
  personalInfo,
} from '../data/portfolio';
import SectionHeader from './SectionHeader';

export default function Education() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="border-t border-[#D9D7D0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="05"
          eyebrow="Academic Background"
          title="Education & Credentials"
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Education Timeline Entry */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <h3 className="mb-5 font-mono text-xs tracking-[0.14em] text-[#737373] uppercase">
              Education
            </h3>
            <div className="border-t border-[#D9D7D0] pt-5">
              <p className="font-mono text-xs text-[#6F2632]">
                {educationData.expectedGraduation}
              </p>
              <h4 className="mt-2 font-display text-2xl font-semibold text-[#171717]">
                {educationData.institution}
              </h4>
              <p className="mt-1.5 text-base font-medium text-[#171717]/85">
                {educationData.degree}
              </p>
              <p className="mt-2 text-sm text-[#737373]">
                {educationData.location}
              </p>
            </div>

            {/* Resume Readiness Row */}
            <div className="mt-10 border-t border-[#D9D7D0] pt-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-mono text-xs tracking-[0.14em] text-[#737373] uppercase">
                  Curriculum Vitae / Resume
                </h3>
                {personalInfo.resume.available && personalInfo.resume.url ? (
                  <a
                    href={personalInfo.resume.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link text-sm font-medium text-[#6F2632]"
                  >
                    Download PDF
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="font-mono text-xs text-[#737373]">
                    {personalInfo.resume.statusLabel}
                  </span>
                )}
              </div>
              {!personalInfo.resume.available && (
                <p className="mt-2.5 text-sm leading-relaxed text-[#737373]">
                  {personalInfo.resume.note}
                </p>
              )}
            </div>
          </motion.div>

          {/* Certifications List */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <h3 className="mb-5 font-mono text-xs tracking-[0.14em] text-[#737373] uppercase">
              Certifications
            </h3>
            <div className="divide-y divide-[#D9D7D0] border-y border-[#D9D7D0]">
              {certificationsData.map((cert) => (
                <div key={cert.id} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold text-[#171717]">
                      {cert.title}
                    </h4>
                    <span className="font-mono text-xs text-[#6F2632]">
                      Completed
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#737373]">
                    Issued by {cert.issuer}
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-[#737373]">
                    Certificate file slot: {cert.replacePath}
                  </p>
                </div>
              ))}
              <div className="py-4 text-xs text-[#737373]">
                Additional credentials can be added directly in{' '}
                <code className="font-mono text-[#171717]">
                  src/data/portfolio.js
                </code>
                .
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
