import { contactLinks, contactHeading, footerText } from '../content/contact'
import { useInView } from '../hooks/useInView'

export default function Contact() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <>
      <section
        ref={ref}
        id="contact"
        className={`py-19 pb-24 px-8 ${
          inView
            ? 'transition-[opacity,transform] duration-500 ease-out opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="max-w-[1120px] mx-auto">
          <p className="eyebrow flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase text-blue mb-[34px]">
            Get in touch
          </p>
          <h2 className="font-sans font-semibold text-[clamp(26px,3.4vw,38px)] tracking-[-0.02em] leading-[1.12] max-w-[20ch] text-ink">
            {contactHeading}
          </h2>
          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3.5 font-mono text-sm tracking-[0.03em]">
            {contactLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="text-ink border-b border-rule hover:border-hivis pb-[3px] no-underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
      <footer className="border-t border-rule px-8 py-6 pb-10 font-mono text-[11px] tracking-[0.08em] uppercase text-ink-soft">
        <div className="max-w-[1120px] mx-auto">{footerText}</div>
      </footer>
    </>
  )
}
