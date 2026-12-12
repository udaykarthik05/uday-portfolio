import { motion, useReducedMotion } from 'framer-motion';
import { journeyData } from '../data/portfolio';
import AssetPlaceholder from './AssetPlaceholder';
import SectionHeader from './SectionHeader';

export default function Experience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="border-t border-[#D9D7D0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="04"
          eyebrow="Experience & Activities"
          title="My Journey"
          subtitle="Internships, campus technical involvement, and hackathon problem solving."
        />

        <div className="relative border-l border-[#D9D7D0] pl-6 sm:pl-10">
          <div className="space-y-12">
            {journeyData.map((entry, idx) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative"
              >
                {/* Minimal timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[29px] top-1.5 h-2 w-2 bg-[#6F2632] sm:-left-[45px]"
                />

                <div className="grid gap-4 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-4">
                    <span className="font-mono text-xs tracking-wider text-[#737373] uppercase">
                      {entry.index} / {entry.type}
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#171717]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#737373]">
                      {entry.organization}
                    </p>
                  </div>

                  <div className="lg:col-span-8">
                    <p className="max-w-[60ch] text-sm leading-[1.7] text-[#171717]/85 sm:text-base">
                      {entry.description}
                    </p>

                    {entry.hasCertificatePlaceholder && entry.certificate && (
                      <div className="mt-6 max-w-md">
                        <AssetPlaceholder
                          src={entry.certificate.src}
                          alt={`${entry.certificate.title} placeholder`}
                          title={entry.certificate.title}
                          subtitle={`Issued by ${entry.certificate.issuer}`}
                          replacePath={entry.certificate.replacePath}
                          aspectClass="aspect-[16/10]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
