interface Props {
  title: string
  jp: string
  desc?: string
}

export default function SectionHeading({ title, jp, desc }: Props) {
  return (
    <div className="mb-12 flex flex-col items-center text-center">
      <span className="font-serif-jp text-sm tracking-[0.35em] text-sakura-500">{jp}</span>
      <h2 className="mt-2 font-serif-jp text-3xl font-bold text-text sm:text-4xl">{title}</h2>
      <span className="mt-4 h-px w-16 bg-gradient-to-r from-transparent via-sakura-400 to-transparent" />
      {desc && <p className="mt-4 max-w-xl text-sm text-text-muted sm:text-base">{desc}</p>}
    </div>
  )
}
