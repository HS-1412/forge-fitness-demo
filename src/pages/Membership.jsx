import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Phone, Dumbbell, Calendar, Clock, MessageSquare, CheckCircle2, Send } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import MembershipCard from '../components/MembershipCard'
import { membershipPlans, programs } from '../data/programsData'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  program: '',
  date: '',
  time: '',
  request: '',
}

const timeSlots = ['6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM']

export default function Membership() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      newErrors.name = 'Please enter your full name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address.'
    }
    if (!/^[\d+\-\s()]{7,20}$/.test(form.phone)) {
      newErrors.phone = 'Please enter a valid phone number.'
    }
    if (!form.date) {
      newErrors.date = 'Please select a date.'
    }
    if (!form.time) {
      newErrors.time = 'Please select a time.'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validate()) {
      setSubmitted(true)
      setForm(initialForm)
      setTimeout(() => setSubmitted(false), 6000)
    }
  }

  return (
    <PageTransition>
      <PageHero
        eyebrow="Join The Club"
        title="Membership"
        subtitle="Choose the plan that fits your goals, or book a free trial session to experience Forge first."
        image="https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?q=80&w=1600&auto=format&fit=crop"
      />

      {/* MEMBERSHIP PLANS */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Choose Your Plan"
            title="Membership Plans"
            description="Transparent pricing with no hidden fees. Cancel or upgrade anytime."
          />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-16 items-stretch">
            {membershipPlans.map((plan, i) => (
              <MembershipCard key={plan.id} plan={plan} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* TRIAL BOOKING */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div>
              <span className="eyebrow">Not Sure Yet?</span>
              <h2 className="heading-md text-white mt-5">Book a Free Trial</h2>
              <p className="body-luxe mt-5">
                Experience a full session with one of our coaches before committing to a membership. No pressure, just great training.
              </p>
            </div>

            <div className="glass-panel p-6 space-y-5">
              <div className="flex items-start gap-4">
                <Clock className="text-ember-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-white font-sans font-medium">Gym Hours</p>
                  <p className="text-charcoal-400 font-body text-base">Mon–Fri: 5 AM – 11 PM · Sat: 6 AM – 9 PM · Sun: 7 AM – 6 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Dumbbell className="text-ember-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-white font-sans font-medium">First Trial is Free</p>
                  <p className="text-charcoal-400 font-body text-base">One complimentary session per new member, any program of your choice.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="text-ember-400 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-white font-sans font-medium">Need Assistance?</p>
                  <p className="text-charcoal-400 font-body text-base">+91 9409016646</p>
                </div>
              </div>
            </div>

            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop"
              alt="Strength training session"
              className="rounded-2xl object-cover w-full h-56"
            />
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="glass-panel p-8 sm:p-10 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex flex-col items-center text-center py-16"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-ember-gradient flex items-center justify-center mb-6"
                    >
                      <CheckCircle2 className="text-white" size={38} />
                    </motion.div>
                    <h3 className="font-display text-3xl sm:text-4xl text-white mb-3 uppercase">Trial request received.</h3>
                    <p className="text-charcoal-400 font-body text-lg max-w-md">
                      Thank you for choosing Forge. Our front desk will confirm your free trial session via email shortly.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                    noValidate
                  >
                    <div className="sm:col-span-2">
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <User size={15} className="text-ember-400" /> Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        className="input-luxe"
                      />
                      {errors.name && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.name}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Mail size={15} className="text-ember-400" /> Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className="input-luxe"
                      />
                      {errors.email && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.email}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Phone size={15} className="text-ember-400" /> Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 9409016646"
                        className="input-luxe"
                      />
                      {errors.phone && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.phone}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Dumbbell size={15} className="text-ember-400" /> Program of Interest
                      </label>
                      <select name="program" value={form.program} onChange={handleChange} className="input-luxe appearance-none">
                        <option value="" className="bg-charcoal-900">Select a program</option>
                        {programs.map((p) => (
                          <option key={p.id} value={p.name} className="bg-charcoal-900">{p.name}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Calendar size={15} className="text-ember-400" /> Date
                      </label>
                      <input
                        type="date"
                        name="date"
                        min={today}
                        value={form.date}
                        onChange={handleChange}
                        className="input-luxe"
                      />
                      {errors.date && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.date}</p>}
                    </div>

                    <div>
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <Clock size={15} className="text-ember-400" /> Time
                      </label>
                      <select name="time" value={form.time} onChange={handleChange} className="input-luxe appearance-none">
                        <option value="" className="bg-charcoal-900">Select a time</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot} className="bg-charcoal-900">{slot}</option>
                        ))}
                      </select>
                      {errors.time && <p className="text-red-400 text-xs mt-1.5 font-sans">{errors.time}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-charcoal-300 font-sans text-sm mb-2 flex items-center gap-2">
                        <MessageSquare size={15} className="text-ember-400" /> Goals or Notes (optional)
                      </label>
                      <textarea
                        name="request"
                        value={form.request}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Fitness goals, injuries, experience level..."
                        className="input-luxe resize-none"
                      />
                    </div>

                    <div className="sm:col-span-2 mt-2">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="btn-ember w-full sm:w-auto"
                      >
                        Book Free Trial <Send size={16} />
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  )
}
