export default function About() {
  return (
    <section id="about" className="py-28 bg-white px-6">
      <div className="max-w-3xl mx-auto">
        <p className="text-accent text-xs font-semibold tracking-[0.25em] uppercase mb-12">
          About
        </p>
        <div className="space-y-7 text-slate-600 text-lg leading-relaxed">
          <p>
            My career started in Brazil, working on government data systems: large,
            often rigid infrastructure that touched millions of people. From there I
            moved into construction project management, where decisions get made fast
            and the margin for error is thin. Real estate followed: transactions,
            valuations, and the slow realization that most of the industry was still
            operating on gut feel and manual processes. Now I'm in Toronto, working
            at the intersection of proptech and applied AI, building tools that turn
            operational complexity into clear, actionable information.
          </p>
          <p>
            The thread running through all of it is the same. Institutions and
            systems are built to serve people, and somewhere along the way, many of
            them stop doing that well. Sometimes it's scale. Sometimes it's legacy
            infrastructure. Sometimes it's just a culture that never learned to
            question the way things are done. I believe data and technology exist to
            fix that gap: not to replace judgment, but to sharpen it. That's what
            I'm building toward.
          </p>
        </div>
        <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-400 font-medium">
          <span>📍 Toronto, Canada</span>
          <span>🌐 PT · EN · ES</span>
        </div>
      </div>
    </section>
  )
}
