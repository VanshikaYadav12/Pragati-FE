type ProcessStepProps = {
  index: string
  title: string
  description: string
}

export default function ProcessStep({ index, title, description }: ProcessStepProps) {
  return (
    <div className="group relative flex flex-col items-center gap-3 text-center">
      <div className="relative grid h-14 w-14 place-items-center rounded-full bg-cream-50 ring-1 ring-brand-100 shadow-soft transition-all duration-500 group-hover:-translate-y-1 group-hover:ring-brand-300 group-hover:shadow-card">
        {/* soft pulsing ring on hover */}
        <span className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-brand-300/0 transition-all duration-500 group-hover:ring-brand-300/40 group-hover:scale-125" />
        <span className="font-display text-lg font-semibold text-brand-700">
          {index}
        </span>
      </div>
      <h3 className="font-display text-base font-semibold text-ink-900 transition-colors duration-300 group-hover:text-brand-700">
        {title}
      </h3>
      <p className="max-w-xs text-[13px] leading-relaxed text-ink-700/65">
        {description}
      </p>
    </div>
  )
}
