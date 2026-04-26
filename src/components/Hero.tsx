export default function Hero() {
  return (
    <section className="hero-bg min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-4xl mx-auto text-center">
        <p className="animate-fade-up text-accent text-xs font-semibold tracking-[0.25em] uppercase mb-8">
          Data &nbsp;·&nbsp; Proptech &nbsp;·&nbsp; AI
        </p>
        <h1 className="animate-fade-up-delay text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-8">
          Systems were built to serve people.{' '}
          <span className="text-accent-light">
            I&nbsp;help make sure they still do.
          </span>
        </h1>
        <p className="animate-fade-up-delay-2 text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
          I use data, technology, and operational experience to cut through
          complexity and help organizations make better decisions, faster.
        </p>
        <div className="animate-fade-up-delay-2">
          <a
            href="#projects"
            className="inline-block border border-accent text-accent px-8 py-3 text-sm font-semibold tracking-widest uppercase hover:bg-accent hover:text-navy transition-all duration-200"
          >
            See My Work
          </a>
        </div>
      </div>
    </section>
  )
}
