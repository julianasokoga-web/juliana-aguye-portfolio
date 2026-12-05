import { useState } from 'react'
import {
  ArrowDown, ArrowRight, ArrowUpRight, HeartPulse, Stethoscope,
  Activity, Users, BookOpen, ShieldCheck, Menu, X, Mail, MapPin,
  Linkedin, ExternalLink, GraduationCap, BriefcaseMedical, Globe2,
  HandHeart, Phone
} from 'lucide-react'

const experience = [
  {
    role: 'Telehealth / Healthcare Professional',
    organisation: 'Mobihealth',
    period: 'Nov 2026 – Present',
    detail: 'Supporting access to healthcare through telehealth engagement, health education, patient support and community outreach activities.'
  },
  {
    role: 'Registered Nurse – Internship',
    organisation: 'Alliance Hospital, Abuja',
    period: 'Oct 2025 – Nov 2026',
    detail: 'Provided patient-centred bedside nursing support, patient assessment, vital-sign monitoring, medication support, clinical documentation and infection prevention in a hospital setting.'
  },
  {
    role: 'Home Care Nurse',
    organisation: 'Chezy Care Agency',
    period: 'Dec 2024 – May 2025',
    detail: 'Delivered individualised home-based nursing care, supported activities of daily living and assisted with wound, PEG and tracheostomy care.'
  },
  {
    role: 'Adaptation Placement Nurse',
    organisation: 'General Hospital, Jos',
    period: 'Feb – Nov 2024',
    detail: 'Built practical experience across clinical settings, supporting patient monitoring, nursing procedures, documentation and collaborative care.'
  },
  {
    role: 'Nurse Manager',
    organisation: 'Pelicam Pharmacy and Store',
    period: 'Aug 2024',
    detail: 'Supported day-to-day nursing and healthcare operations, client guidance and safe service delivery.'
  },
]

const strengths = [
  { icon: Stethoscope, title: 'Clinical Nursing', text: 'Patient assessment, vital signs, medication support, wound care and clinical documentation.' },
  { icon: HeartPulse, title: 'Patient-Centred Care', text: 'Compassionate, respectful care that recognises each person’s needs, dignity and preferences.' },
  { icon: Activity, title: 'Telehealth & Community Health', text: 'Health education, remote patient support, community engagement and outreach coordination.' },
  { icon: ShieldCheck, title: 'Safety & Quality', text: 'Infection prevention, attention to detail, teamwork and commitment to safe practice.' },
]

const qualifications = [
  { title: 'BSc Nursing', institution: 'Maryam Abacha American University of Nigeria', year: '2019 – 2023', note: 'Second Class Upper' },
  { title: 'Registered Nurse (RN)', institution: 'Nursing and Midwifery Council of Nigeria', year: '2024', note: 'Practising licence currently valid' },
  { title: 'Diploma in Education', institution: 'NTC Kaduna', year: '', note: 'TRCN-licensed teacher' },
]

const training = [
  'Clinical Care for Autistic Adults — Harvard (2025)',
  'Palliative Care and Aged Care modules — University of Tasmania (2025)',
  'CPR, AED, First Aid and Basic Life Support — NHCPS (recertified 2025)',
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">JA</span><span>Juliana Aguye<span className="brand-dot">.</span></span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'Expertise', 'Experience', 'Impact', 'Contact'].map(item => <a key={item} href={'#' + item.toLowerCase()} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s connect <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
          <div className="hero-content">
            <p className="eyebrow light"><span /> REGISTERED NURSE · HEALTHCARE PROFESSIONAL</p>
            <h1>Compassionate care.<br /><em>Meaningful impact.</em></h1>
            <p className="hero-copy">I’m Juliana Emmanuela Aguye, a Registered Nurse passionate about quality patient care, accessible healthcare and healthier communities.</p>
            <div className="hero-actions"><a className="button button-gold" href="#about">Explore my profile <ArrowDown size={16} /></a><a className="button button-outline" href="#contact">Contact me <ArrowUpRight size={16} /></a><a className="button button-outline" href="/documents/Juliana_Emmanuela_Aguye_Public_CV.pdf" download>Download CV <ArrowUpRight size={16} /></a></div>
            <div className="hero-meta"><span><MapPin size={15} /> Nigeria · Open to international opportunities</span><span className="availability"><i /> Open to opportunities</span></div>
          </div>
          <div className="portrait-wrap">
            <div className="portrait-card">
              <div className="portrait-placeholder"><img src="/images/profile.jpg.jpg" alt="Juliana Emmanuela Aguye" className="profile-photo" /><div className="portrait-caption">Juliana Emmanuela Aguye<br /><small>Registered Nurse</small></div></div>
              <div className="portrait-seal"><HeartPulse size={23} /><span>CARE WITH<br />COMPASSION</span></div>
            </div>
            <div className="hero-note"><span>01</span><div><strong>People first.</strong><small>Always.</small></div></div>
          </div>
          <a className="scroll-cue" href="#about"><span /> SCROLL TO DISCOVER</a>
        </section>

        <section className="intro section-pad" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="intro-grid">
            <div><p className="eyebrow">A nurse with a wider purpose</p><h2>Care is more than<br /><em>a clinical task.</em></h2></div>
            <div className="intro-text"><p className="lead">I bring together clinical nursing, home-based care, telehealth and community health to support people through different stages of their healthcare journey.</p><p>My experience has strengthened my ability to assess needs, monitor patients, communicate clearly, educate individuals and families, coordinate care and work collaboratively. I value dignity, empathy, safety and continuous learning in every setting.</p><p>Beyond clinical practice, I am committed to health awareness, youth development and initiatives that help communities make informed decisions about their wellbeing.</p></div>
          </div>
          <div className="stat-row"><div><strong>4+</strong><span>Healthcare settings</span></div><div><strong>10+</strong><span>Years in teaching & mentoring</span></div><div><strong>3</strong><span>Connected areas of impact</span></div><div><strong>RN</strong><span>Licensed nursing professional</span></div></div>
        </section>

        <section className="expertise section-pad" id="expertise">
          <div className="section-heading"><div><div className="section-kicker">02 / WHAT I DO</div><p className="eyebrow">Skills grounded in service</p><h2>Areas of <em>expertise.</em></h2></div><p className="heading-aside">A practical, people-focused approach shaped by clinical experience and community engagement.</p></div>
          <div className="expertise-grid">{strengths.map(({icon: Icon, title, text}, i) => <article className="expertise-card" key={title}><span className="card-number">0{i + 1}</span><div className="expertise-icon"><Icon size={24} strokeWidth={1.6} /></div><h3>{title}</h3><p>{text}</p><span className="card-line" /></article>)}</div>
        </section>

        <section className="experience section-pad" id="experience">
          <div className="section-kicker">03 / PROFESSIONAL JOURNEY</div>
          <div className="section-heading"><div><p className="eyebrow">Experience across care settings</p><h2>Where I’ve <em>contributed.</em></h2></div><p className="heading-aside">Each role has added to my understanding of safe, coordinated and compassionate healthcare.</p></div>
          <div className="timeline">{experience.map((job, i) => <article className="timeline-item" key={job.organisation}><div className="timeline-index">0{i + 1}</div><div className="timeline-main"><div className="timeline-top"><div><h3>{job.role}</h3><p className="organisation">{job.organisation}</p></div><span className="period">{job.period}</span></div><p className="job-detail">{job.detail}</p></div></article>)}</div>
        </section>

        <section className="credentials section-pad">
          <div className="section-kicker">04 / EDUCATION & CREDENTIALS</div>
          <div className="section-heading"><div><p className="eyebrow">Learning and professional standards</p><h2>Built on knowledge.<br /><em>Guided by care.</em></h2></div><div className="credential-icon"><GraduationCap size={42} strokeWidth={1.2} /></div></div>
          <div className="credential-grid"><div className="credential-list">{qualifications.map(q => <div className="credential-item" key={q.title}><div className="credential-symbol"><GraduationCap size={19} /></div><div><h3>{q.title}</h3><p>{q.institution}</p><small>{q.year}{q.year && q.note ? ' · ' : ''}{q.note}</small></div></div>)}</div><div className="training-panel"><p className="eyebrow">Selected professional development</p><h3>Continual learning<br />for better care.</h3>{training.map(item => <div className="training-item" key={item}><ShieldCheck size={17} /><span>{item}</span></div>)}</div></div>
        </section>

        <section className="impact section-pad" id="impact">
          <div className="section-kicker">05 / BEYOND THE CLINIC</div>
          <div className="impact-intro"><div><p className="eyebrow">Community, education & advocacy</p><h2>Healthier people.<br /><em>Stronger communities.</em></h2></div><p>My commitment to wellbeing extends beyond individual care. I contribute to community health activities, youth development and learning initiatives that encourage people to discover their potential and make informed choices.</p></div>
          <div className="impact-grid">
            <article className="impact-card impact-feature"><div className="impact-icon"><Users /></div><span className="impact-label">YOUTH DEVELOPMENT</span><h3>Transformers Club</h3><p>Leading a youth-focused initiative supporting confidence, self-discovery, discipline and personal growth for young people through physical and online engagement.</p><span className="impact-stat">~200 <small>young people engaged</small></span></article>
            <article className="impact-card"><div className="impact-icon"><HandHeart /></div><span className="impact-label">COMMUNITY SERVICE</span><h3>Volunteer Nursing</h3><p>Contributing to community-focused nursing and health awareness through Shalom Health Foundation and Transforming Church community activities.</p></article>
            <article className="impact-card"><div className="impact-icon"><Globe2 /></div><span className="impact-label">HEALTH ADVOCACY</span><h3>Youth Outreach</h3><p>Volunteer involvement with CASRHA since 2023, supporting outreach and health education activities reported to have reached more than 5,000 young people collectively.</p></article>
            <article className="impact-card"><div className="impact-icon"><BookOpen /></div><span className="impact-label">TEACHING & MENTORING</span><h3>Learning that empowers</h3><p>More than a decade of teaching and mentoring experience, including online tutoring and coordination of learning activities.</p></article>
          </div>
        </section>

        <section className="closing-band"><div className="closing-mark"><BriefcaseMedical size={30} /></div><div><p className="eyebrow light">THE NEXT CHAPTER</p><h2>Ready to make a<br /><em>meaningful difference.</em></h2></div><a href="#contact" className="button button-gold">Start a conversation <ArrowUpRight size={16} /></a></section>

        <section className="contact section-pad" id="contact">
          <div className="section-kicker">06 / GET IN TOUCH</div>
          <div className="contact-grid"><div><p className="eyebrow">Opportunities & collaboration</p><h2>Let’s connect<br /><em>with purpose.</em></h2><p className="contact-copy">I welcome conversations about healthcare opportunities, telehealth, public health initiatives, community partnerships and meaningful ways to improve care.</p></div><div className="contact-details"><a href="mailto:julianaaguye@gmail.com"><span className="contact-icon"><Mail /></span><span><small>EMAIL</small><strong>julianaaguye@gmail.com</strong></span><ArrowUpRight /></a><a href="https://www.linkedin.com/in/juliana-emmanuela-aguye-77b052291/" target="_blank" rel="noreferrer"><span className="contact-icon"><Linkedin /></span><span><small>LINKEDIN</small><strong>Connect professionally</strong></span><ArrowUpRight /></a><div className="location-line"><span className="contact-icon"><MapPin /></span><span><small>LOCATION</small><strong>Nigeria · Open to international opportunities</strong></span></div></div></div>
        </section>
      </main>
      <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">JA</span><span>Juliana Aguye<span className="brand-dot">.</span></span></a><p>Registered Nurse · Healthcare Professional · Public Health Advocate</p><span>© {new Date().getFullYear()} Juliana Emmanuela Aguye</span></footer>
    </div>
  )
}

export default App