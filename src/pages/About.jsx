import { motion } from 'framer-motion'
import { Dumbbell, Award, Target, Users, Flame } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import PageHero from '../components/PageHero'
import SectionHeading from '../components/SectionHeading'
import TrainerCard from '../components/TrainerCard'
import { awards, timeline, galleryImages } from '../data/awards'
import { trainers } from '../data/trainers'

const philosophy = [
  {
    icon: Target,
    title: 'Results-Driven Programming',
    description: 'Every program is built on proven training science, structured for measurable, lasting progress.',
  },
  {
    icon: Users,
    title: 'Community & Accountability',
    description: 'Train alongside a community that motivates you and coaches who keep you accountable.',
  },
  {
    icon: Flame,
    title: 'Relentless Coaching Standard',
    description: 'Our coaches are certified, experienced and genuinely invested in every member\'s progress.',
  },
]

const facilityGallery = galleryImages.filter((img) => img.category === 'Facility' || img.category === 'Training').slice(0, 6)

export default function About() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Our Story"
        title="About Forge"
        subtitle="A story of discipline, precision and an unwavering pursuit of strength."
        image="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1600&auto=format&fit=crop"
      />

      {/* STORY */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Since 2013</span>
            <h2 className="heading-lg text-white mt-6">Built on Discipline</h2>
            <p className="body-luxe mt-6">
              Forge began as a bold vision to bring serious, results-driven strength training to Mumbai — a place where science-backed coaching, community and grit converge into real transformation.
            </p>
            <p className="body-luxe mt-4">
              What started as a small strength studio in Lower Parel has grown into one of the city&apos;s most respected fitness facilities, earning national recognition while staying true to our founding belief: strength is built through consistency, not shortcuts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-4"
          >
            <img
              src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=700&auto=format&fit=crop"
              alt="Strength training floor"
              className="rounded-2xl object-cover w-full h-64 mt-8"
            />
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=700&auto=format&fit=crop"
              alt="Gym facility"
              className="rounded-2xl object-cover w-full h-64"
            />
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="The Principles That Guide Us"
            description="Three pillars form the foundation of every program we build."
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16">
            {philosophy.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-panel p-8 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-white/5 border border-ember-400/30 flex items-center justify-center mb-5">
                  <p.icon className="text-ember-400" size={26} />
                </div>
                <h3 className="font-display text-xl text-white mb-3 uppercase">{p.title}</h3>
                <p className="text-charcoal-400 font-body text-base">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="section-padding bg-charcoal-900 overflow-hidden">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <span className="eyebrow">Coaching Leadership</span>
            <h2 className="heading-lg text-white mt-6">Arjun Deshmukh, Founder</h2>
            <p className="body-luxe mt-6">
              A former national-level powerlifter, Arjun leads our coaching team with an unwavering dedication to progressive, sustainable training. His approach blends heavy compound lifting with structured recovery and nutrition guidance.
            </p>
            <div className="flex items-center gap-4 mt-8">
              <div className="w-12 h-12 rounded-full bg-ember-gradient flex items-center justify-center">
                <Dumbbell className="text-white" size={22} />
              </div>
              <div>
                <p className="text-white font-display text-xl uppercase">Founder & Head Coach</p>
                <p className="text-charcoal-400 text-sm font-sans">Est. 2013 · 14+ Years Experience</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <img
              src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=900&auto=format&fit=crop"
              alt="Arjun Deshmukh, Founder of Forge"
              className="rounded-2xl object-cover w-full h-[420px]"
            />
          </motion.div>
        </div>
      </section>

      {/* TEAM */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading eyebrow="Our Team" title="Meet the Trainers" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {trainers.map((trainer, i) => (
              <TrainerCard key={trainer.id} trainer={trainer} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* FACILITY GALLERY */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading eyebrow="Behind the Scenes" title="Inside Our Facility" />
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-16">
            {facilityGallery.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-xl overflow-hidden aspect-square"
              >
                <img src={img.src} alt={img.alt} loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading eyebrow="Our Journey" title="A Timeline of Milestones" />
          <div className="mt-20 relative max-w-3xl mx-auto">
            <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-ember-400/60 via-ember-400/30 to-transparent sm:-translate-x-1/2" />
            <div className="space-y-14">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-10 pl-12 sm:pl-0 ${
                    i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse sm:text-right'
                  }`}
                >
                  <div className="absolute left-4 sm:left-1/2 top-1 w-3.5 h-3.5 rounded-full bg-ember-gradient -translate-x-1/2 shadow-ember" />
                  <div className="sm:w-1/2" />
                  <div className="glass-panel p-6 sm:w-1/2">
                    <span className="text-ember-400 font-display text-3xl">{item.year}</span>
                    <h3 className="font-display text-xl text-white mt-1 mb-2 uppercase">{item.title}</h3>
                    <p className="text-charcoal-400 font-body text-base">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading eyebrow="Recognition" title="Awards & Achievements" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {awards.map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="glass-panel p-7 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-ember-gradient flex items-center justify-center flex-shrink-0">
                  <Award className="text-white" size={22} />
                </div>
                <div>
                  <h3 className="font-display text-lg text-white leading-snug uppercase">{award.title}</h3>
                  <p className="text-ember-400 text-xs font-sans uppercase tracking-widest mt-1 mb-2">{award.year} · {award.org}</p>
                  <p className="text-charcoal-400 font-body text-base">{award.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
