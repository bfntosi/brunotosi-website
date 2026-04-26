interface Project {
  title: string
  description: string
  tags: string[]
  link?: string
  comingSoon?: boolean
}

const projects: Project[] = [
  {
    title: 'Ownright Closing Coordination Dashboard',
    description:
      'Real-time visibility into real estate closing workflows, surfacing bottlenecks and streamlining coordination across legal, financial, and operational teams.',
    tags: ['React', 'TypeScript', 'Data Viz', 'Proptech'],
    link: 'https://ownright-dashboard.vercel.app',
  },
  {
    title: 'Pathmark Brokerage Intelligence',
    description:
      'Market intelligence platform for real estate brokerages, combining transaction data with AI-generated insights for strategic decision-making.',
    tags: ['Python', 'SQL', 'AI', 'Real Estate'],
    comingSoon: true,
  },
  {
    title: 'Project Profitability Dashboard',
    description:
      'Construction project analytics tool tracking cost variance, schedule performance, and profitability across an active project portfolio.',
    tags: ['Python', 'SQL', 'Data Viz', 'Construction'],
    comingSoon: true,
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-slate-50 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-accent text-xs font-semibold tracking-[0.25em] uppercase mb-4">
          Projects
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-navy mb-16 tracking-tight">
          Selected Work
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-white rounded-lg p-8 flex flex-col border border-slate-100 hover:border-accent/40 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      {project.comingSoon && (
        <span className="text-xs font-semibold text-slate-400 tracking-[0.2em] uppercase mb-4">
          Coming Soon
        </span>
      )}
      <h3 className="text-navy font-bold text-lg mb-3 leading-snug">
        {project.title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-6 flex-1">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2 mb-8">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-medium"
          >
            {tag}
          </span>
        ))}
      </div>
      {project.comingSoon ? (
        <button
          disabled
          className="w-full border border-slate-200 text-slate-400 py-2.5 text-sm font-medium rounded cursor-not-allowed"
        >
          Coming Soon
        </button>
      ) : (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full border border-accent text-accent py-2.5 text-sm font-semibold text-center hover:bg-accent hover:text-white transition-all duration-200 rounded"
        >
          View Project →
        </a>
      )}
    </div>
  )
}
