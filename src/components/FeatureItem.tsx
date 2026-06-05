import Icon, { type IconName } from './ui/Icon'

type FeatureItemProps = {
  icon: IconName
  title: string
  description: string
}

export default function FeatureItem({ icon, title, description }: FeatureItemProps) {
  return (
    <div className="group flex flex-col gap-2">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-500 transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-brand-100 group-hover:text-brand-700 group-hover:shadow-soft">
        <Icon name={icon} className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
      </span>
      <h3 className="font-display text-base font-semibold text-ink-900">{title}</h3>
      <p className="text-[13px] leading-relaxed text-ink-700/65">{description}</p>
    </div>
  )
}
