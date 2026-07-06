import { Link } from 'react-router-dom'
import { Instagram, Facebook, Twitter, Flame, MapPin, Phone, Mail, CalendarCheck } from 'lucide-react'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Programs', path: '/programs' },
  { name: 'About', path: '/about' },
  { name: 'Membership', path: '/membership' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
]

const hours = [
  { day: 'Monday – Friday', time: '5:00 AM – 11:00 PM' },
  { day: 'Saturday', time: '6:00 AM – 9:00 PM' },
  { day: 'Sunday', time: '7:00 AM – 6:00 PM' },
]

const socials = [
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
]

const bookingPartners = [
  { name: 'Cult.fit', href: 'https://www.cult.fit' },
  { name: 'Fitternity', href: 'https://www.fitternity.com' },
]

export default function Footer() {
  return (
    <footer className="bg-charcoal-950 border-t border-white/10 pt-20 pb-8">
      <div className="container-luxe">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <Flame className="text-ember-400" size={26} strokeWidth={1.5} />
              <span className="font-display text-3xl text-white uppercase">Forge</span>
            </Link>
            <p className="text-charcoal-400 font-body text-base leading-relaxed mb-6">
              A premium strength and performance gym delivering expert coaching and results in the heart of Lower Parel, Mumbai.
            </p>
            <div className="flex items-center gap-3 mb-6">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/15 text-charcoal-300 hover:text-ember-400 hover:border-ember-400/60 transition-all duration-300"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
            <p className="text-charcoal-500 font-sans text-xs uppercase tracking-widest mb-3">Book Classes Via</p>
            <div className="flex items-center gap-3">
              {bookingPartners.map((partner) => (
                <a
                  key={partner.name}
                  href={partner.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 text-charcoal-300 text-xs font-sans uppercase tracking-wider hover:text-ember-400 hover:border-ember-400/60 transition-all duration-300"
                >
                  <CalendarCheck size={13} /> {partner.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-sans text-white uppercase tracking-[0.2em] text-sm mb-6">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-charcoal-400 hover:text-ember-400 transition-colors duration-300 font-body text-lg"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-white uppercase tracking-[0.2em] text-sm mb-6">Gym Hours</h4>
            <ul className="space-y-3">
              {hours.map((h) => (
                <li key={h.day} className="font-body text-lg">
                  <span className="block text-charcoal-300">{h.day}</span>
                  <span className="block text-charcoal-500 text-base">{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans text-white uppercase tracking-[0.2em] text-sm mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-charcoal-400 font-body text-lg">
                <MapPin size={19} className="text-ember-400 mt-1 flex-shrink-0" />
                <span>DEMO PROJECT</span>
              </li>
              <li className="flex items-center gap-3 text-charcoal-400 font-body text-lg">
                <Phone size={19} className="text-ember-400 flex-shrink-0" />
                <span>+91 9409016646</span>
              </li>
              <li className="flex items-center gap-3 text-charcoal-400 font-body text-lg">
                <Mail size={19} className="text-ember-400 flex-shrink-0" />
                <span>hello@forgefitness.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-charcoal-500 text-sm font-sans">
            © {new Date().getFullYear()} Forge Fitness Club. All rights reserved.
          </p>
          <p className="text-charcoal-500 text-sm font-sans">
            Built for strength. Built for you.
          </p>
        </div>
      </div>
    </footer>
  )
}
