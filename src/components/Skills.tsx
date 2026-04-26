const skillGroups = [
  {
    label: 'Data & Engineering',
    skills: ['Python', 'SQL', 'React', 'TypeScript', 'Data Visualization', 'ETL Pipelines'],
  },
  {
    label: 'Domain',
    skills: [
      'Real Estate',
      'Proptech',
      'Construction Operations',
      'Project Management',
      'Government Data Systems',
    ],
  },
  {
    label: 'AI & Tools',
    skills: ['LLM Integration', 'Prompt Engineering', 'AI Workflow Automation', 'Claude API'],
  },
  {
    label: 'Languages',
    skills: ['Portuguese', 'English', 'Spanish'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-white px-6">
      <div className="max-w-4xl mx-auto">
        <p className="text-accent text-xs font-semibold tracking-[0.25em] uppercase mb-4">
          Skills
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-navy mb-16 tracking-tight">
          What I Work With
        </h2>
        <div className="space-y-10">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <p className="text-slate-400 text-xs font-semibold tracking-[0.2em] uppercase mb-4">
                {group.label}
              </p>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="border border-slate-200 text-slate-700 px-4 py-2 text-sm font-medium hover:border-accent hover:text-accent transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
