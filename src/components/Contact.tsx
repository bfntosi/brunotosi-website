export default function Contact() {
  return (
    <section id="contact" className="hero-bg py-28 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-accent text-xs font-semibold tracking-[0.25em] uppercase mb-4">
          Contact
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
          Let's Work Together
        </h2>
        <p className="text-slate-400 text-lg mb-14 max-w-xl mx-auto leading-relaxed">
          Open to conversations about data, proptech, product, and building
          things that actually serve people.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:bfntosi@gmail.com"
            className="border border-accent text-accent px-8 py-3 text-sm font-semibold tracking-wide hover:bg-accent hover:text-navy transition-all duration-200"
          >
            bfntosi@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/bruno-ftosi/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-slate-600 text-slate-300 px-8 py-3 text-sm font-semibold tracking-wide hover:border-accent hover:text-accent transition-all duration-200"
          >
            LinkedIn →
          </a>
        </div>
      </div>
      <p className="text-center text-slate-600 text-xs mt-20">
        © 2025 Bruno Tosi
      </p>
    </section>
  )
}
