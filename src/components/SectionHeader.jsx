import { motion, useReducedMotion } from 'framer-motion';

export default function SectionHeader({ index, eyebrow, title, subtitle }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 sm:mb-14"
    >
      <div className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.16em] text-[#737373] uppercase">
        {index && <span className="text-[#6F2632]">{index}</span>}
        {index && <span aria-hidden="true">/</span>}
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#737373]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
