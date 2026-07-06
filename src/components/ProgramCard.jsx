import { motion } from 'framer-motion'
import { Star, Sparkles, Clock } from 'lucide-react'

export default function ProgramCard({ program, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.08 }}
      whileHover={{ y: -6 }}
      className="group glass-panel overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={program.image}
          alt={program.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {program.popular && (
            <span className="flex items-center gap-1 bg-ember-gradient text-white text-[11px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <Star size={11} fill="currentColor" /> Popular
            </span>
          )}
          {program.newProgram && (
            <span className="flex items-center gap-1 bg-white/90 text-charcoal-900 text-[11px] font-sans font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
              <Sparkles size={11} /> New
            </span>
          )}
        </div>

        <div className="absolute top-3 right-3 flex items-center gap-1 bg-charcoal-950/70 backdrop-blur-sm text-white text-[11px] font-sans px-2.5 py-1 rounded-full">
          {program.level}
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-display text-2xl text-white leading-snug uppercase">{program.name}</h3>
        </div>
        <p className="text-charcoal-400 font-body text-base leading-relaxed flex-1 mb-4">{program.description}</p>
        <div className="flex items-center justify-between border-t border-white/10 pt-3">
          <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-charcoal-500 font-sans">
            <Clock size={12} /> {program.duration}
          </span>
          <span className="font-display text-xl text-ember-400 whitespace-nowrap">₹{program.price.toLocaleString('en-IN')}</span>
        </div>
      </div>
    </motion.div>
  )
}
