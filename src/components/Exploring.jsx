import { motion, useReducedMotion } from 'framer-motion';
import { exploringTopics } from '../data/portfolio';
import SectionHeader from './SectionHeader';

export default function Exploring() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="exploring"
      className="border-t border-[#D9D7D0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="06"
          eyebrow="Active Study Interests"
          title="Always Learning. Always Building."
          subtitle="Areas I am actively studying and experimenting with—listed candidly as ongoing learning interests rather than claimed production expertise."
        />

        <div className="grid gap-x-12 gap-y-0 border-t border-[#D9D7D0] md:grid-cols-2">
          {exploringTopics.map((topic, idx) => (
            <motion.div
              key={topic.title}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.03 }}
              className="border-b border-[#D9D7D0] py-6"
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-semibold text-[#171717]">
                  {topic.title}
                </h3>
                <span className="shrink-0 font-mono text-[11px] tracking-wider text-[#6F2632] uppercase">
                  {topic.category}
                </span>
              </div>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#737373]">
                {topic.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
