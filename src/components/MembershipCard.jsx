import { motion } from 'framer-motion'
import { Check, Star } from 'lucide-react'
import Button from './Button'

export default function MembershipCard({ plan, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`relative flex flex-col h-full p-8 rounded-2xl border ${
        plan.highlighted
          ? 'bg-ember-gradient border-transparent shadow-ember-lg'
          : 'glass-panel'
      }`}
    >
      {plan.highlighted && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-white text-ember-600 text-[11px] font-sans font-bold uppercase tracking-wider px-3 py-1 rounded-full">
          <Star size={11} fill="currentColor" /> Most Popular
        </span>
      )}
      <h3 className={`font-display text-3xl uppercase mb-2 ${plan.highlighted ? 'text-white' : 'text-white'}`}>{plan.name}</h3>
      <p className={`font-body text-base mb-6 ${plan.highlighted ? 'text-white/90' : 'text-charcoal-400'}`}>{plan.description}</p>
      <div className="flex items-baseline gap-1 mb-6">
        <span className={`font-display text-4xl ${plan.highlighted ? 'text-white' : 'text-ember-400'}`}>₹{plan.price.toLocaleString('en-IN')}</span>
        <span className={`font-sans text-sm ${plan.highlighted ? 'text-white/80' : 'text-charcoal-500'}`}>{plan.period}</span>
      </div>
      <ul className="flex flex-col gap-3 flex-1 mb-8">
        {plan.features.map((feature) => (
          <li key={feature} className={`flex items-start gap-2.5 font-body text-base ${plan.highlighted ? 'text-white/95' : 'text-charcoal-300'}`}>
            <Check size={18} className={plan.highlighted ? 'text-white flex-shrink-0 mt-0.5' : 'text-ember-400 flex-shrink-0 mt-0.5'} />
            {feature}
          </li>
        ))}
      </ul>
      <Button to="/membership" variant={plan.highlighted ? 'outline' : 'ember'} className={plan.highlighted ? '!border-white !text-white hover:!bg-white/20' : ''}>
        Choose {plan.name}
      </Button>
    </motion.div>
  )
}
