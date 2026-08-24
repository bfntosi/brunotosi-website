import { approachBlocks } from '../content/approach'
import { useInView } from '../hooks/useInView'

export default function Approach() {
  const { ref, inView } = useInView<HTMLElement>()

  return (
    <section
      ref={ref}
      id="approach"
      className={`py-19 px-8 border-b border-rule ${
        inView
          ? 'transition-[opacity,transform] duration-500 ease-out opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="max-w-[1120px] mx-auto">
        <p className="eyebrow flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase text-blue mb-[34px]">
          How I work
        </p>
        <h2 className="font-sans font-semibold text-[clamp(26px,3.4vw,38px)] tracking-[-0.02em] leading-[1.12] max-w-[22ch] text-ink mb-3.5">
          The technology is rarely the hard part.
        </h2>
        <div className="grid gap-[34px] md:grid-cols-3 md:gap-11 mt-11">
          {approachBlocks.map((block) => (
            <div key={block.heading}>
              <span className="block font-mono text-[11px] text-blue tracking-[0.1em] mb-3.5">
                {block.num}
              </span>
              <h3 className="font-sans font-semibold text-[19px] tracking-[-0.01em] text-ink mb-2.5">
                {block.heading}
              </h3>
              <p className="text-[17px] text-ink-soft leading-[1.6]">{block.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
