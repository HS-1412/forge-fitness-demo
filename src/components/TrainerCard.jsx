import { motion } from 'framer-motion'
import { Instagram, Dumbbell } from 'lucide-react'

export default function TrainerCard({ trainer, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className="group glass-panel overflow-hidden flex flex-col h-full"
    >
      <div className="relative h-72 overflow-hidden">
        <img
          src={trainer.image}
          alt={trainer.name}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/10 to-transparent" />
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${trainer.name} on Instagram`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-charcoal-950/60 backdrop-blur-sm flex items-center justify-center text-white hover:text-ember-400 transition-colors"
        >
          <Instagram size={16} />
        </a>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-2xl text-white leading-snug mb-1 uppercase">{trainer.name}</h3>
        <p className="text-ember-400 text-xs font-sans uppercase tracking-widest mb-3">{trainer.role}</p>
        <p className="text-charcoal-400 font-body text-base leading-relaxed flex-1">{trainer.bio}</p>
        <span className="mt-4 flex items-center gap-2 w-fit text-[11px] uppercase tracking-[0.2em] text-charcoal-500 font-sans border-t border-white/10 pt-3">
          <Dumbbell size={12} className="text-ember-400" /> {trainer.speciality}
        </span>
      </div>
    </motion.div>
  )
}
