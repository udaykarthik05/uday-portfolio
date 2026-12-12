import { motion, useReducedMotion } from 'framer-motion';
import { skillCategories } from '../data/portfolio';
import SectionHeader from './SectionHeader';

export default function Skills() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="border-t border-[#D9D7D0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeader
              index="03"
              eyebrow="Toolkit"
              title="My Technical Toolkit"
              subtitle="Languages, frameworks, databases, and AI concepts I use to build software."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#D9D7D0] border-y border-[#D9D7D0]">
              {skillCategories.map((category, idx) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-[#737373] uppercase sm:col-span-4">
                    {category.title}
                  </h3>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2 sm:col-span-8">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm font-medium text-[#171717] sm:text-base"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
