import { projects } from '../content/work'
import type { Project } from '../content/types'
import { useInView } from '../hooks/useInView'

export default function Work() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      id="work"
      className={`py-19 px-8 border-b border-rule ${
        inView
          ? 'transition-[opacity,transform] duration-500 ease-out opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="max-w-[1120px] mx-auto">
        <p className="eyebrow flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase text-blue mb-[34px]">
          Selected work
        </p>
        <h2 className="font-sans font-semibold text-[clamp(26px,3.4vw,38px)] tracking-[-0.02em] leading-[1.12] max-w-[22ch] text-ink mb-3.5">
          Things I built because something was slower than it needed to be.
        </h2>
        {projects.map((project, i) => (
          <ProjectRow key={project.title} project={project} first={i === 0} />
        ))}
      </div>
    </section>
  )
}

function ProjectRow({ project, first }: { project: Project; first: boolean }) {
  return (
    <div
      className={`grid gap-[22px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-14 py-11 ${
        first ? 'border-t-0 pt-2' : 'border-t border-rule'
      }`}
    >
      <div>
        <h3 className="font-sans font-semibold text-2xl tracking-[-0.015em] leading-[1.2] text-ink mb-3">
          {project.title}
        </h3>
        <div className="font-mono text-[11.5px] leading-[1.9] tracking-[0.03em] text-ink-soft">
          {project.stack.map((entry, idx) => (
            <span key={idx} className="block">
              <span className="text-blue">{entry.label}</span>{' '}
              {entry.href ? (
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink border-b border-rule hover:border-hivis pb-[1px] no-underline"
                >
                  {entry.value}
                </a>
              ) : (
                entry.value
              )}
            </span>
          ))}
        </div>
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-4 font-mono text-xs tracking-[0.03em] text-ink border-b border-rule hover:border-hivis pb-[3px] no-underline"
          >
            View project
          </a>
        )}
      </div>
      <div>
        {project.body.map((paragraph, idx) => (
          <p key={idx} className="mb-4 text-ink-soft last:mb-0">
            {paragraph}
          </p>
        ))}
        <p className="border-l-2 border-hivis pl-4 text-[17px] text-ink-soft">
          <strong className="text-ink font-medium">{project.outcome.lead}</strong>
          {project.outcome.rest}
        </p>
      </div>
    </div>
  )
}
