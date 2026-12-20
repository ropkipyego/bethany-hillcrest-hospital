import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Activity, ArrowRight, ArrowUpRight, Baby, BriefcaseMedical, CheckCircle2,
  Clock3, Cross, HeartPulse, Hospital, MapPin, Menu, Microscope, ShieldCheck,
  Stethoscope, X, Building2, Navigation, ClipboardList
} from 'lucide-react'

const locations = [
  {
    id: 'olposimoru',
    name: 'Olposimoru',
    county: 'Narok County',
    area: 'Olposimoru Ward · Narok North',
    level: 'Level 3',
    facilityType: 'Medical Centre',
    coordinates: '-0.566126, 35.75224',
    map: 'https://www.google.com/maps/search/?api=1&query=-0.566126%2C35.75224',
    services: [
      'General outpatient care', 'General emergency services', 'Inpatient care',
      'Basic obstetric and maternity care', 'Focused antenatal care',
      'Child immunisation and newborn care', 'Ultrasound services',
      'Laboratory services', 'Basic dental and eye care',
      'Family planning', 'Mental health services', 'HIV and STI prevention, testing and care'
    ],
    registry: 'Kenya Master Health Facility Registry · Facility 23825',
    hours: 'Listed as open 24 hours'
  },
  {
    id: 'menengai-west',
    name: 'Menengai West',
    county: 'Nakuru County',
    area: 'Menengai West Ward · Rongai',
    level: 'Level 4',
    facilityType: 'Primary Care Hospital',
    coordinates: '-0.244368, 36.0057132',
    map: 'https://www.google.com/maps/search/?api=1&query=-0.244368%2C36.0057132',
    services: [
      'General outpatient care', 'Family planning', 'HIV counselling and testing',
      'Condom distribution and STI prevention'
    ],
    registry: 'Kenya Master Health Facility Registry · Facility 23758',
    hours: 'Listed as open 24 hours'
  }
]

const serviceGroups = [
  { icon: Stethoscope, title: 'Outpatient care', text: 'General outpatient services are listed for both locations.' },
  { icon: HeartPulse, title: 'Maternal & child health', text: 'Antenatal, maternity, immunisation and newborn services are listed at Olposimoru.' },
  { icon: Microscope, title: 'Diagnostics', text: 'Laboratory and ultrasound services are listed at Olposimoru.' },
  { icon: Baby, title: 'Family planning', text: 'Family-planning services are listed at both locations.' },
  { icon: Activity, title: 'HIV & STI services', text: 'Counselling, testing, prevention and related care are listed across the facilities.' },
  { icon: BriefcaseMedical, title: 'Additional clinical care', text: 'Emergency, inpatient, dental, eye and mental-health services are listed at Olposimoru.' }
]

const reveal = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: .55, ease: 'easeOut' as const } }
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeLocation, setActiveLocation] = useState('olposimoru')
  const selected = locations.find(location => location.id === activeLocation) ?? locations[0]

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="announcement">
        <div className="container announcement-inner">
          <span><ShieldCheck size={14}/> Patient-centred healthcare</span>
          <span><MapPin size={14}/> Serving communities in Narok and Nakuru Counties</span>
        </div>
      </div>

      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home" aria-label="Bethany Hillcrest Hospital home" onClick={closeMenu}>
            <span className="brand-symbol"><Cross size={25}/></span>
            <span className="brand-copy"><strong>BETHANY <em>HILLCREST</em></strong><small>HOSPITAL</small></span>
          </a>
          <button className="mobile-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X/> : <Menu/>}
          </button>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#locations" onClick={closeMenu}>Our locations</a>
            <a className="nav-cta" href="#locations" onClick={closeMenu}>Find a facility <ArrowUpRight size={16}/></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image"/>
          <div className="hero-shade"/>
          <div className="container hero-layout">
            <motion.div className="hero-content" initial="hidden" animate="show" variants={reveal}>
              <div className="eyebrow eyebrow-light"><span/> CARE CLOSE TO HOME</div>
              <h1>Healthcare with<br/><em>people at heart.</em></h1>
              <p>Bethany Hillcrest Hospital serves communities across Narok and Nakuru Counties, with facilities at Olposimoru and Menengai West.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#locations">Explore our facilities <ArrowRight size={17}/></a>
                <a className="button button-outline" href="#services">View services</a>
              </div>
              <div className="hero-trust"><span><HeartPulse size={16}/> Community-focused care</span><span><Building2 size={16}/> Two listed locations</span></div>
            </motion.div>
            <motion.aside className="hero-card" initial={{opacity:0, x:20}} animate={{opacity:1, x:0}} transition={{delay:.25,duration:.6}}>
              <div className="hero-card-icon"><Hospital size={22}/></div>
              <small>FIND THE RIGHT FACILITY</small>
              <strong>Care across two counties</strong>
              <p>Choose the location closest to you and view its listed services and directions.</p>
              <a href="#locations">View locations <ArrowUpRight size={15}/></a>
            </motion.aside>
          </div>
          <div className="hero-bottom container">
            <span>OLPOSIMORU · NAROK</span><i/><span>MENENGAI WEST · NAKURU</span>
          </div>
        </section>

        <section className="intro-strip">
          <div className="container intro-grid">
            <div><span className="intro-number">02</span><span><small>FACILITIES</small><strong>Two locations</strong></span></div>
            <div><span className="intro-number">02</span><span><small>COUNTIES</small><strong>Narok & Nakuru</strong></span></div>
            <div><span className="intro-number"><Clock3 size={25}/></span><span><small>FACILITY DIRECTORY</small><strong>24-hour listing*</strong></span></div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container about-grid">
            <motion.div className="about-visual" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}>
              <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1100&q=85" alt="Healthcare professional in a clinical environment"/>
              <div className="visual-caption"><span><HeartPulse size={19}/></span><div><b>Care that respects every person</b><small>Our commitment to the communities we serve</small></div></div>
            </motion.div>
            <motion.div className="about-copy" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}>
              <div className="eyebrow"><span/> ABOUT BETHANY HILLCREST</div>
              <h2>Closer care.<br/><em>Stronger communities.</em></h2>
              <p className="lead">Our facilities are positioned to serve patients and families in the communities around Olposimoru and Menengai West.</p>
              <p>We are building a more accessible way for patients to find facility information, understand the services listed at each location and get directions before they visit.</p>
              <a className="text-link" href="#locations">Explore our locations <ArrowRight size={17}/></a>
            </motion.div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <div><div className="eyebrow"><span/> SERVICES DIRECTORY</div><h2>Healthcare services<br/><em>within reach.</em></h2></div>
              <p>The service areas below are drawn from public facility-directory records. Availability, schedules and the specific services offered should be confirmed directly with the relevant facility before visiting.</p>
            </div>
            <div className="service-grid">
              {serviceGroups.map((service, index) => (
                <motion.article className="service-card" key={service.title} initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} transition={{delay:index*.06}}>
                  <span className="service-icon"><service.icon size={23}/></span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="locations-section section" id="locations">
          <div className="container">
            <div className="section-heading location-heading">
              <div><div className="eyebrow"><span/> FIND A BETHANY HILLCREST FACILITY</div><h2>Choose your<br/><em>nearest location.</em></h2></div>
              <p>View each facility’s location, public directory classification, listed services and map directions.</p>
            </div>
            <div className="location-tabs" role="tablist" aria-label="Choose facility">
              {locations.map(location => (
                <button key={location.id} role="tab" aria-selected={activeLocation === location.id} className={activeLocation === location.id ? 'location-tab active' : 'location-tab'} onClick={() => setActiveLocation(location.id)}>
                  <MapPin size={16}/>{location.name}<span>{location.county}</span>
                </button>
              ))}
            </div>
            <motion.div className="location-detail" key={selected.id} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:.3}}>
              <div className="location-map-panel">
                <div className="map-art"><div className="map-grid"/><span className="map-pin"><MapPin size={27}/></span><span className="map-label">{selected.name}</span></div>
                <a className="button button-primary map-button" href={selected.map} target="_blank" rel="noreferrer">Get directions <Navigation size={16}/></a>
              </div>
              <div className="location-info">
                <div className="location-kicker"><span className="status-dot"/> PUBLIC FACILITY DIRECTORY LISTING</div>
                <h3>{selected.name}</h3>
                <p className="location-area"><MapPin size={16}/>{selected.area}, {selected.county}</p>
                <div className="location-meta">
                  <span><small>Facility classification</small><b>{selected.level} · {selected.facilityType}</b></span>
                  <span><small>Operating status</small><b>Listed as operational</b></span>
                  <span><small>Opening information</small><b>{selected.hours}</b></span>
                </div>
                <div className="listed-services">
                  <h4><ClipboardList size={17}/> Services listed for this facility</h4>
                  <div className="service-chips">{selected.services.map(service => <span key={service}><CheckCircle2 size={13}/>{service}</span>)}</div>
                </div>
                <div className="registry-note">{selected.registry}. Public listings may change; please confirm details with the facility before relying on them.</div>
              </div>
            </motion.div>
            <div className="contact-pending"><ShieldCheck size={18}/><p><b>Facility phone numbers and official email addresses are being verified.</b><br/>We have deliberately not displayed the old Kiamunyi contact details against these two locations.</p></div>
          </div>
        </section>

        <section className="closing-band">
          <div className="container closing-inner">
            <div><div className="eyebrow eyebrow-light"><span/> YOUR NEXT STEP</div><h2>Find the facility<br/><em>closest to you.</em></h2><p>Use the location directory to view directions and the services publicly listed for each facility.</p></div>
            <a className="button button-white" href="#locations">Explore locations <ArrowRight size={17}/></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <a className="brand footer-brand" href="#home"><span className="brand-symbol"><Cross size={23}/></span><span className="brand-copy"><strong>BETHANY <em>HILLCREST</em></strong><small>HOSPITAL</small></span></a>
          <p>Serving communities in Olposimoru, Narok County and Menengai West, Nakuru County.</p>
          <a href="#home">Back to top ↑</a>
        </div>
        <div className="container footer-bottom"><span>© {new Date().getFullYear()} Bethany Hillcrest Hospital.</span><span>*Opening hours and services shown are based on public directory records and must be confirmed with each facility.</span></div>
      </footer>
    </div>
  )
}

export default App
