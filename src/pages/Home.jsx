import { motion } from 'framer-motion'
import { ChevronDown, Flame, Award, Dumbbell, Instagram, ArrowRight, CalendarCheck } from 'lucide-react'
import PageTransition from '../components/PageTransition'
import Button from '../components/Button'
import SectionHeading from '../components/SectionHeading'
import ProgramCard from '../components/ProgramCard'
import TrainerCard from '../components/TrainerCard'
import TestimonialCard from '../components/TestimonialCard'
import StatCounter from '../components/StatCounter'
import Newsletter from '../components/Newsletter'
import { programs } from '../data/programsData'
import { trainers } from '../data/trainers'
import { testimonials } from '../data/testimonials'
import { awards, instagramImages } from '../data/awards'

const featured = programs.filter((p) => p.popular).slice(0, 4)

export default function Home() {
  return (
    <PageTransition>
      {/* HERO */}
      <section className="relative h-screen min-h-[680px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop"
            alt="Forge Fitness Club gym floor"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal-950/80 via-charcoal-950/50 to-charcoal-950" />
          <div className="absolute inset-0 bg-charcoal-950/30" />
        </div>

        <div className="relative container-luxe pt-16">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="eyebrow"
            >
              Mumbai&apos;s Premium Strength & Performance Gym
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="heading-xl text-white mt-6"
            >
              Forge Your <span className="ember-text">Strongest</span> Self
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="body-luxe mt-6 max-w-xl"
            >
              Expert coaching, science-backed programming and a community that pushes you further. Step into Forge and start your transformation today.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="flex flex-wrap gap-4 mt-10"
            >
              <Button to="/membership" icon={ArrowRight}>Join Now</Button>
              <Button to="/programs" variant="outline">View Programs</Button>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-charcoal-400 text-xs uppercase tracking-[0.3em] font-sans">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
            <ChevronDown className="text-ember-400" size={22} />
          </motion.div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="relative bg-charcoal-950 py-16 border-y border-white/10">
        <div className="container-luxe grid grid-cols-2 md:grid-cols-4 gap-10">
          <StatCounter end={11} suffix="+" label="Years of Excellence" />
          <StatCounter end={12} suffix="+" label="Expert Trainers" />
          <StatCounter end={5} suffix="k+" label="Members Trained" />
          <StatCounter end={4} suffix=".9★" label="Rated Gym" />
        </div>
      </section>

      {/* FEATURED PROGRAMS */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Signature Programs"
            title="Most Popular Programs"
            description="A curated selection of our most in-demand training programs, built for real results."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {featured.map((program, i) => (
              <ProgramCard key={program.id} program={program} index={i} />
            ))}
          </div>
          <div className="flex justify-center mt-14">
            <Button to="/programs" variant="outline" icon={ArrowRight}>Explore All Programs</Button>
          </div>
        </div>
      </section>

      {/* COACH SECTION */}
      <section className="section-padding bg-charcoal-950 overflow-hidden">
        <div className="container-luxe grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=900&auto=format&fit=crop"
                alt="Founder Arjun Deshmukh"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-6 glass-panel px-6 py-5 flex items-center gap-4 shadow-ember-lg">
              <Dumbbell className="text-ember-400" size={32} />
              <div>
                <p className="text-white font-display text-xl leading-none uppercase">14+ Years</p>
                <p className="text-charcoal-400 text-xs font-sans uppercase tracking-widest mt-1">Coaching Experience</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="eyebrow">Meet Our Founder</span>
            <h2 className="heading-lg text-white mt-6">Arjun Deshmukh</h2>
            <p className="body-luxe mt-6">
              A former national-level powerlifter, Arjun founded Forge to bring evidence-based strength coaching to Mumbai. His approach blends heavy compound lifting with structured progressive overload, tailored to every member&apos;s goals.
            </p>
            <p className="body-luxe mt-4">
              &ldquo;Strength isn&apos;t built overnight. It&apos;s built rep by rep, session by session, with a coach who actually cares about your progress.&rdquo;
            </p>
            <div className="mt-8">
              <Button to="/about" variant="outline" icon={ArrowRight}>Our Story</Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TRAINER PREVIEW */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Our Team"
            title="Meet the Trainers"
            description="Certified specialists across strength, CrossFit, yoga and personal training."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {trainers.map((trainer, i) => (
              <TrainerCard key={trainer.id} trainer={trainer} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* AWARDS */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Recognition"
            title="Awards & Accolades"
            description="Our commitment to coaching excellence has been recognized across the fitness industry."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {awards.slice(0, 3).map((award, i) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="glass-panel p-8 text-center flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-ember-gradient flex items-center justify-center mb-5">
                  <Award className="text-white" size={28} />
                </div>
                <h3 className="font-display text-xl text-white mb-1 uppercase">{award.title}</h3>
                <p className="text-ember-400 text-sm font-sans uppercase tracking-widest mb-3">{award.year} · {award.org}</p>
                <p className="text-charcoal-400 font-body text-base">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-charcoal-900">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Member Results"
            title="What Our Members Say"
            description="Every transformation story reflects the coaching and community behind it."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="section-padding bg-charcoal-950">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Follow Along"
            title={
              <span className="flex items-center gap-3 justify-center">
                <Instagram className="text-ember-400" size={30} /> @forgefitness
              </span>
            }
            description="Get a behind-the-scenes look at our training floor, our coaches and our community."
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mt-16">
            {instagramImages.map((src, i) => (
              <motion.a
                key={i}
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ scale: 1.05 }}
                className="relative aspect-square rounded-xl overflow-hidden group"
              >
                <img src={src} alt={`Instagram post ${i + 1}`} loading="lazy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-charcoal-950/0 group-hover:bg-charcoal-950/50 transition-all duration-300 flex items-center justify-center">
                  <Instagram className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" size={22} />
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="pb-24 sm:pb-32 bg-charcoal-900">
        <div className="container-luxe">
          <Newsletter />
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1600&auto=format&fit=crop"
            alt="Training session"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-charcoal-950/85" />
        </div>
        <div className="relative container-luxe text-center flex flex-col items-center gap-6">
          <Flame className="text-ember-400" size={40} />
          <h2 className="heading-lg text-white max-w-2xl">Ready to Start Your Transformation?</h2>
          <Button to="/membership" icon={ArrowRight}>Join Now</Button>
          <div className="flex items-center gap-3 mt-2">
            <span className="text-charcoal-400 font-sans text-xs uppercase tracking-widest">Or book a class via</span>
            <a
              href="https://www.cult.fit"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-charcoal-200 text-xs font-sans uppercase tracking-wider hover:text-ember-400 hover:border-ember-400/60 transition-all duration-300"
            >
              <CalendarCheck size={13} /> Cult.fit
            </a>
            <a
              href="https://www.fitternity.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-charcoal-200 text-xs font-sans uppercase tracking-wider hover:text-ember-400 hover:border-ember-400/60 transition-all duration-300"
            >
              <CalendarCheck size={13} /> Fitternity
            </a>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
