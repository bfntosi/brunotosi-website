import { currentlyItems } from '../content/currently'

export default function Currently() {
  return (
    <section id="now" className="py-19 px-8 border-b border-rule">
      <div className="max-w-[1120px] mx-auto">
        <p className="eyebrow flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase text-blue mb-[34px]">
          Currently
        </p>
        <h2 className="font-sans font-semibold text-[clamp(26px,3.4vw,38px)] tracking-[-0.02em] leading-[1.12] max-w-[22ch] text-ink mb-3.5">
          What I'm building toward.
        </h2>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-y-10 md:gap-x-14 mt-2">
          {currentlyItems.map((item) => (
            <div key={item.heading} className="flex gap-4 items-start">
              <span className="w-[7px] h-[7px] rounded-full bg-hivis mt-[11px] flex-none" />
              <div>
                <h3 className="font-sans font-semibold text-[17px] text-ink mb-1">{item.heading}</h3>
                <p className="text-[16.5px] text-ink-soft leading-[1.55]">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
