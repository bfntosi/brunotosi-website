import { hero } from '../content/hero'

export default function Hero() {
  return (
    <div className="max-w-[1120px] mx-auto px-8 pt-24 pb-18 border-b border-rule">
      <h1 className="font-sans font-semibold text-[clamp(38px,6.4vw,76px)] leading-[1.02] tracking-[-0.025em] max-w-[16ch] text-ink">
        {hero.heading.before}
        <span className="mark-hl">
          <span>{hero.heading.highlight}</span>
        </span>
      </h1>
      <p className="mt-[34px] max-w-[56ch] text-xl leading-[1.6] text-ink-soft">
        {hero.lede.before}
        <strong className="text-ink font-medium">{hero.lede.strong}</strong>
        {hero.lede.after}
      </p>
      <div className="mt-[38px] flex flex-wrap gap-x-7 gap-y-2.5 font-mono text-xs tracking-[0.06em] uppercase text-ink-soft">
        {hero.meta.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
    </div>
  )
}
