import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '../data/portfolio';
import AssetPlaceholder from './AssetPlaceholder';
import SectionHeader from './SectionHeader';

function ProjectLinks({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-5 pt-2 text-sm">
      {project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link font-medium text-[#171717] hover:text-[#6F2632]"
        >
          <span>View Repository on GitHub</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      ) : (
        <span
          title={project.repoPlaceholderNote}
          className="font-mono text-xs text-[#737373]"
        >
          GitHub link pending — configurable in portfolio.js
        </span>
      )}

      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="editorial-link font-medium text-[#6F2632] hover:text-[#171717]"
        >
          <span>Live Demo</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
    </div>
  );
}

export default function Projects() {
  const shouldReduceMotion = useReducedMotion();
  const [projectOne, projectTwo, projectThree] = projectsData;

  const reveal = {
    initial: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  };

  return (
    <section
      id="projects"
      className="border-t border-[#D9D7D0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          index="02"
          eyebrow="Selected Work"
          title="Things I've Built"
          subtitle="An index of engineering projects and agentic AI prototypes focused on practical software architecture, data retrieval, and intelligent workflows."
        />

        <div className="divide-y divide-[#D9D7D0] border-t border-[#D9D7D0]">
          {/* CASE STUDY 01 — Left Visual / Right Editorial Column */}
          {projectOne && (
            <motion.article {...reveal} className="py-14 sm:py-18">
              <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="lg:col-span-7">
                  <AssetPlaceholder
                    src={projectOne.screenshot.src}
                    alt={projectOne.screenshot.alt}
                    title={projectOne.title}
                    subtitle="Application interface & semantic search workspace"
                    replacePath={projectOne.screenshot.replacePath}
                    aspectClass="aspect-[16/10]"
                    caption={projectOne.screenshot.caption}
                  />
                </div>

                <div className="space-y-5 lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-[#D9D7D0] pb-3 font-mono text-xs uppercase">
                    <span className="text-[#6F2632]">
                      Project {projectOne.number}
                    </span>
                    <span className="text-[#737373]">{projectOne.status}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#171717] sm:text-3xl">
                    {projectOne.title}
                  </h3>

                  <p className="border-l-2 border-[#D9D7D0] pl-4 text-sm leading-relaxed text-[#737373]">
                    <strong className="font-medium text-[#171717]">
                      Problem:{' '}
                    </strong>
                    {projectOne.problemStatement}
                  </p>

                  <p className="text-sm leading-[1.7] text-[#171717]/85 sm:text-base">
                    {projectOne.description}
                  </p>

                  <ul className="space-y-1.5 border-t border-[#D9D7D0] pt-4 text-sm text-[#737373]">
                    {projectOne.highlights.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-[#6F2632]">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="font-mono text-xs leading-relaxed text-[#737373]">
                    {projectOne.stack.join(' · ')}
                  </p>

                  <ProjectLinks project={projectOne} />
                </div>
              </div>
            </motion.article>
          )}

          {/* CASE STUDY 02 — Asymmetrical Reverse Layout (Text Left / Image Right) */}
          {projectTwo && (
            <motion.article {...reveal} className="py-14 sm:py-18">
              <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
                <div className="order-2 space-y-5 bg-[#EFECE6] p-6 sm:p-8 lg:order-1 lg:col-span-5">
                  <div className="flex items-center justify-between border-b border-[#D9D7D0] pb-3 font-mono text-xs uppercase">
                    <span className="text-[#6F2632]">
                      Project {projectTwo.number}
                    </span>
                    <span className="text-[#737373]">{projectTwo.status}</span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold text-[#171717] sm:text-3xl">
                    {projectTwo.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#737373]">
                    <strong className="font-medium text-[#171717]">
                      Problem:{' '}
                    </strong>
                    {projectTwo.problemStatement}
                  </p>

                  <p className="text-sm leading-[1.7] text-[#171717]/85 sm:text-base">
                    {projectTwo.description}
                  </p>

                  <ul className="space-y-1.5 border-t border-[#D9D7D0] pt-4 text-sm text-[#737373]">
                    {projectTwo.highlights.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-[#6F2632]">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="font-mono text-xs leading-relaxed text-[#737373]">
                    {projectTwo.stack.join(' · ')}
                  </p>

                  <ProjectLinks project={projectTwo} />
                </div>

                <div className="order-1 lg:order-2 lg:col-span-7">
                  <AssetPlaceholder
                    src={projectTwo.screenshot.src}
                    alt={projectTwo.screenshot.alt}
                    title={projectTwo.title}
                    subtitle="Movie discovery & recommendation interface"
                    replacePath={projectTwo.screenshot.replacePath}
                    aspectClass="aspect-[16/10]"
                    caption={projectTwo.screenshot.caption}
                  />
                </div>
              </div>
            </motion.article>
          )}

          {/* CASE STUDY 03 — Full-Width Featured Architectural Spread */}
          {projectThree && (
            <motion.article {...reveal} className="pt-14 pb-4 sm:pt-18">
              <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="mb-2 flex items-center gap-3 font-mono text-xs uppercase">
                    <span className="text-[#6F2632]">
                      Project {projectThree.number}
                    </span>
                    <span aria-hidden="true" className="text-[#D9D7D0]">
                      /
                    </span>
                    <span className="text-[#737373]">{projectThree.status}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#171717] sm:text-4xl">
                    {projectThree.title}
                  </h3>
                </div>

                <ProjectLinks project={projectThree} />
              </div>

              <AssetPlaceholder
                src={projectThree.screenshot.src}
                alt={projectThree.screenshot.alt}
                title={projectThree.title}
                subtitle="Hack Hyderabad 3.0 — Agentic triage & Hindsight memory architecture"
                replacePath={projectThree.screenshot.replacePath}
                aspectClass="aspect-[16/9] lg:aspect-[21/9]"
                caption={projectThree.screenshot.caption}
                className="mb-8"
              />

              <div className="grid gap-8 border-t border-[#D9D7D0] pt-7 md:grid-cols-12">
                <div className="md:col-span-5">
                  <h4 className="mb-2 font-mono text-xs tracking-wider text-[#737373] uppercase">
                    Context &amp; Overview
                  </h4>
                  <p className="mb-3 text-sm leading-relaxed text-[#737373]">
                    <strong className="font-medium text-[#171717]">
                      Problem:{' '}
                    </strong>
                    {projectThree.problemStatement}
                  </p>
                  <p className="text-sm leading-[1.7] text-[#171717]/85">
                    {projectThree.description}
                  </p>
                </div>

                <div className="md:col-span-4">
                  <h4 className="mb-2 font-mono text-xs tracking-wider text-[#737373] uppercase">
                    Key Exploration Areas
                  </h4>
                  <ul className="space-y-1.5 text-sm text-[#737373]">
                    {projectThree.highlights.map((item) => (
                      <li key={item} className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs text-[#6F2632]">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-3">
                  <h4 className="mb-2 font-mono text-xs tracking-wider text-[#737373] uppercase">
                    Technology Stack
                  </h4>
                  <ul className="space-y-1 font-mono text-xs text-[#171717]">
                    {projectThree.stack.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          )}
        </div>
      </div>
    </section>
  );
}
