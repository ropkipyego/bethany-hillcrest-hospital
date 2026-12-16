import { useState } from 'react'
import { motion } from 'framer-motion'
import { Activity, ArrowRight, ArrowUpRight, Baby, CalendarDays, CheckCircle2, ChevronDown, Clock3, Cross, HeartPulse, Hospital, MapPin, Menu, Microscope, Phone, ShieldCheck, Stethoscope, Syringe, Users, WalletCards, X } from 'lucide-react'

const phone = '0704 444 435'
const services = [
  { icon: Stethoscope, title: 'Outpatient care', desc: 'Consultations, assessment and ongoing care for everyday health needs.' },
  { icon: HeartPulse, title: 'Accident & emergency', desc: 'Urgent medical attention. Call ahead in an emergency.' },
  { icon: Microscope, title: 'Laboratory services', desc: 'Diagnostic testing to support informed clinical decisions.' },
  { icon: Cross, title: 'Pharmacy', desc: 'Access to prescribed medicines and guidance from pharmacy staff.' },
  { icon: Baby, title: 'Maternity & child health', desc: 'Care for mothers, babies and growing families.' },
  { icon: Activity, title: 'Specialist clinics', desc: 'A range of additional clinical services. Contact us to confirm availability.' },
]
const reveal = { hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: .65, ease: 'easeOut' as const } } }

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', service: 'General enquiry', date: '' })
  const nav = [['Home', '#home'], ['About us', '#about'], ['Services', '#services'], ['Contact', '#contact']]
  const submit = (e: React.FormEvent) => { e.preventDefault(); setSent(true) }
  return <div>
    <div className="topline"><div className="wrap topinner"><span><Clock3 size={14}/> Healthcare information & contact</span><span className="topright"><MapPin size={14}/> Kiamunyi, Nakuru <b>•</b> <a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a></span></div></div>
    <header className="header"><div className="wrap navrow">
      <a className="brand" href="#home"><span className="brandmark"><Cross size={25}/></span><span><strong>BETHANY <i>HILLCREST</i></strong><small>HOSPITAL · KIAMUNYI</small></span></a>
      <nav className={menuOpen ? 'navlinks open' : 'navlinks'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a className="navcta" href="#appointment">Enquire now <ArrowUpRight size={16}/></a></nav>
      <button className="menubtn" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </div></header>

    <main>
      <section className="hero" id="home"><div className="heroimage"/><div className="herooverlay"/><div className="wrap herogrid">
        <motion.div className="herocopy" initial="hidden" animate="show" variants={reveal}>
          <div className="eyebrow light"><span/> HERE FOR YOUR HEALTH</div>
          <h1>Care that puts<br/><em>people first.</em></h1>
          <p>Accessible healthcare for individuals and families in Kiamunyi, Nakuru. Reach out to our team for service information and assistance.</p>
          <div className="heroactions"><a className="btn btn-primary" href="#appointment">Make an enquiry <ArrowRight size={17}/></a><a className="btn btn-ghost" href={`tel:${phone.replaceAll(' ', '')}`}><Phone size={17}/> Call {phone}</a></div>
          <div className="herofoot"><span><ShieldCheck size={17}/> Patient-centred approach</span><span><MapPin size={17}/> Kiamunyi, Nakuru</span></div>
        </motion.div>
        <motion.div className="hero-note" initial={{opacity:0,x:25}} animate={{opacity:1,x:0}} transition={{delay:.35,duration:.7}}><div className="noteicon"><HeartPulse/></div><strong>Your health matters.</strong><span>Talk to our team about the care and services available.</span><a href="#contact">Get in touch <ArrowUpRight size={15}/></a></motion.div>
      </div></section>

      <section className="quickbar"><div className="wrap quickgrid"><a href={`tel:${phone.replaceAll(' ', '')}`}><span className="quickicon"><Phone/></span><span><small>Call our team</small><strong>{phone}</strong></span><ArrowUpRight className="quickarrow"/></a><a href="#services"><span className="quickicon"><Hospital/></span><span><small>Explore</small><strong>Our services</strong></span><ArrowUpRight className="quickarrow"/></a><a href="#contact"><span className="quickicon"><MapPin/></span><span><small>Find us</small><strong>Kiamunyi, Nakuru</strong></span><ArrowUpRight className="quickarrow"/></a></div></section>

      <section className="section about" id="about"><div className="wrap aboutgrid"><motion.div className="aboutvisual" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}><img src="https://images.unsplash.com/photo-155医院?auto=format&fit=crop&w=1000&q=85" onError={e => {e.currentTarget.src='https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1000&q=85'}} alt="Healthcare professional in a clinical environment"/><div className="imagebadge"><Cross/><span><b>Care with compassion</b><small>Every person. Every visit.</small></span></div></motion.div>
        <motion.div className="aboutcopy" initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal}><div className="eyebrow"><span/> WELCOME TO BETHANY HILLCREST</div><h2>Healthcare grounded in <em>care and dignity.</em></h2><p className="lead">We are here to support the health and wellbeing of our community in Kiamunyi and the wider Nakuru area.</p><p>Whether you need a consultation, diagnostic support or guidance on the services available, our team is ready to help you take the next step.</p><a className="textlink" href="#contact">Connect with our team <ArrowRight size={17}/></a></motion.div></div></section>

      <section className="section services" id="services"><div className="wrap"><div className="sectionhead"><div><div className="eyebrow"><span/> HOW WE CAN HELP</div><h2>Care for the things<br/><em>that matter most.</em></h2></div><p>Explore some of the healthcare areas you can enquire about. Please contact the hospital to confirm current service availability and operating arrangements.</p></div><div className="servicegrid">{services.map((s,i)=><motion.article className="servicecard" key={s.title} initial="hidden" whileInView="show" viewport={{once:true}} variants={reveal} transition={{delay:i*.07}}><span className="serviceicon"><s.icon size={23}/></span><h3>{s.title}</h3><p>{s.desc}</p><a href="#appointment" aria-label={`Enquire about ${s.title}`}>Enquire <ArrowUpRight size={16}/></a></motion.article>)}</div></div></section>

      <section className="careband"><div className="wrap careinner"><div><div className="eyebrow light"><span/> NEED ASSISTANCE?</div><h2>Not sure where to start?</h2><p>Speak with our team. We can help you find the right information and next step.</p></div><a className="btn btn-white" href={`tel:${phone.replaceAll(' ', '')}`}><Phone size={17}/> Call the hospital <ArrowRight size={17}/></a></div></section>

      <section className="section appointment" id="appointment"><div className="wrap appointmentgrid"><div className="appointmentcopy"><div className="eyebrow"><span/> GET IN TOUCH</div><h2>Let’s start with a <em>conversation.</em></h2><p>Send an enquiry and our team can follow up using the contact details you provide. This form is a visual prototype only and does not currently send or store submissions.</p><div className="contactline"><span><Phone/></span><div><small>Prefer to call?</small><strong>{phone}</strong></div></div><div className="contactline"><span><MapPin/></span><div><small>Visit us</small><strong>Kiamunyi – Mercy Njeri, Nakuru</strong></div></div></div>
        <form className="enquiryform" onSubmit={submit}><h3>Request a call back</h3><p>Share your details and preferred enquiry.</p>{sent ? <div className="formsuccess"><CheckCircle2 size={28}/><b>Enquiry preview complete</b><span>This prototype is not connected to the hospital yet. Please call {phone} to make a real enquiry.</span><button type="button" onClick={()=>setSent(false)}>Start again</button></div> : <><label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Enter your name"/></label><label>Phone number<input required type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="e.g. 07XX XXX XXX"/></label><label>What would you like to enquire about?<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}><option>General enquiry</option>{services.map(s=><option key={s.title}>{s.title}</option>} )}</select></label><label>Preferred date (optional)<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label><button className="btn btn-dark" type="submit">Preview enquiry <ArrowRight size={17}/></button><small className="privacy">Please do not submit sensitive medical information through this demo form.</small></>}</form>
      </div></section>

      <section className="contactsection" id="contact"><div className="wrap contactgrid"><div><div className="eyebrow light"><span/> FIND BETHANY HILLCREST</div><h2>We’re within<br/><em>your community.</em></h2><p>Visit or contact Bethany Hillcrest Hospital in Kiamunyi, Nakuru.</p><a className="btn btn-white" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=Bethany+Hillcrest+Hospital+Kiamunyi+Nakuru">Open directions <ArrowUpRight size={17}/></a></div><div className="contactdetails"><div><MapPin/><span><small>Address</small><strong>Kiamunyi – Mercy Njeri, Nakuru County, Kenya</strong></span></div><div><Phone/><span><small>Telephone</small><strong><a href={`tel:${phone.replaceAll(' ', '')}`}>{phone}</a></strong></span></div><div><WalletCards/><span><small>Email</small><strong><a href="mailto:bethanyhospitalkiamunyi@gmail.com">bethanyhospitalkiamunyi@gmail.com</a></strong></span></div><div><Clock3/><span><small>Hours</small><strong>Please call to confirm department hours</strong></span></div></div></div></section>
    </main>
    <footer><div className="wrap footerinner"><a className="brand brandfooter" href="#home"><span className="brandmark"><Cross size={22}/></span><span><strong>BETHANY <i>HILLCREST</i></strong><small>HOSPITAL · KIAMUNYI</small></span></a><span>© {new Date().getFullYear()} Bethany Hillcrest Hospital. Website prototype.</span><a href="#home">Back to top ↑</a></div><div className="wrap footnote">Hospital service details, facility classification, insurance arrangements and opening hours should be confirmed by management before public launch.</div></footer>
    <a className="floatcall" href={`tel:${phone.replaceAll(' ', '')}`} aria-label="Call Bethany Hillcrest Hospital"><Phone size={20}/></a>
  </div>
}
export default App