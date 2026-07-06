import useCountUp from '../hooks/useCountUp'

export default function StatCounter({ end, suffix = '', label }) {
  const [ref, count] = useCountUp(end, 2000)

  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-4xl sm:text-5xl text-ember-400 font-normal">
        {count}
        {suffix}
      </p>
      <p className="text-charcoal-400 font-sans text-xs sm:text-sm uppercase tracking-[0.2em] mt-2">{label}</p>
    </div>
  )
}
