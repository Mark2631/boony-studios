import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Camera, Check, ChevronDown, Clock3, Instagram, Menu, MessageCircle, Play, Plus, Video, X, MapPin, Phone, Star, Send, Drone, Film, Printer, Music2, Sparkles, CalendarDays } from 'lucide-react'

const phone = '254790903246'
const waBase = `https://wa.me/${phone}`
const photos = {
  hero: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2200&q=90',
  portrait: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
  wedding: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85',
  event: 'https://images.unsplash.com/photo-1507504031003-b417219a0-acde?auto=format&fit=crop&w=1000&q=85',
  camera: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1000&q=85',
  couple: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85',
  celebration: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85',
  film: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=85',
  studio: 'https://images.unsplash.com/photo-1520857014576-2c4f4c972d57?auto=format&fit=crop&w=1000&q=85'
}

const services = [
  { no:'01', icon:Camera, title:'Photography', desc:'Portraits, studio sessions, family stories and the little details worth keeping.', tags:['Studio portraits','Outdoor shoots','Photo frames'] },
  { no:'02', icon:Video, title:'Film & videography', desc:'Thoughtful visual storytelling for weddings, birthdays, corporate events and brands.', tags:['Wedding films','Event coverage','Corporate video'] },
  { no:'03', icon:Sparkles, title:'Drone & livestream', desc:'A wider perspective and a front-row seat for guests who cannot be in the room.', tags:['Aerial coverage','Multi-camera live','Event streaming'] },
  { no:'04', icon:Printer, title:'Print & branding', desc:'Bring your images and identity into the real world with quality custom finishes.', tags:['T-shirt printing','Photo frames','Vehicle branding'] },
  { no:'05', icon:Music2, title:'Event production', desc:'The production details that make a gathering feel considered, seamless and alive.', tags:['Sound & DJs','Tents & screens','MCs & ushering'] },
  { no:'06', icon:Film, title:'Creative direction', desc:'A joined-up creative team for campaigns, celebrations and meaningful milestones.', tags:['Concept planning','Creative team','Production support'] }
]

const gallery = [
  {src:photos.wedding, title:'The beginning of forever', type:'Weddings', size:'tall'},
  {src:photos.portrait, title:'A study in light', type:'Portraits', size:'short'},
  {src:photos.celebration, title:'A reason to gather', type:'Events', size:'short'},
  {src:photos.couple, title:'Two, in their own world', type:'Weddings', size:'tall'},
  {src:photos.film, title:'Behind the frame', type:'Portraits', size:'short'},
  {src:photos.camera, title:'The craft of seeing', type:'Studio', size:'short'}
]
const hours = [
  ['Monday','7:00 AM – 9:30 PM'],['Tuesday','7:00 AM – 9:00 PM'],['Wednesday','7:00 AM – 9:30 PM'],
  ['Thursday','7:00 AM – 10:00 PM'],['Friday','7:00 AM – 10:00 PM'],['Saturday','7:00 AM – 10:30 PM'],['Sunday','7:00 AM – 11:00 PM']
]
const packages = [
  {name:'The Portrait Session', line:'For the moments that are yours alone.', items:['Studio or outdoor session','Guided posing & creative direction','Edited digital photographs','Print options available'], note:'Best for portraits, graduations & family'},
  {name:'The Celebration', line:'Your day, told beautifully.', items:['Event photography coverage','Cinematic video highlights','Professional editing','Optional drone coverage'], note:'Best for weddings, birthdays & milestones', featured:true},
  {name:'The Full Production', line:'Every angle. Every detail. One team.', items:['Photo & video crew','Drone and livestream options','Sound, screens & event setup','Planning and production support'], note:'Best for large events & corporate work'}
]

function App(){
  const [menuOpen,setMenuOpen] = useState(false)
  const [activeFilter,setActiveFilter] = useState('All')
  const [selectedPhoto,setSelectedPhoto] = useState<typeof gallery[number] | null>(null)
  const [faqOpen,setFaqOpen] = useState(0)
  const [form,setForm] = useState({name:'',event:'Wedding',date:'',location:'',details:''})
  const [sent,setSent] = useState(false)
  const filtered = activeFilter==='All' ? gallery : gallery.filter(p=>p.type===activeFilter)
  const nav = [['Work','#work'],['Services','#services'],['Approach','#approach'],['Packages','#packages'],['Contact','#contact']]
  const sendEnquiry = (e:React.FormEvent) => {
    e.preventDefault()
    const message = `Hello BOONY Studios, I'd like to enquire about an upcoming event.\n\nName: ${form.name}\nEvent: ${form.event}\nDate: ${form.date || 'To be confirmed'}\nLocation: ${form.location || 'To be confirmed'}\nDetails: ${form.details || 'Please share available packages and pricing.'}\n\nPlease help me with a quotation.`
    window.open(`${waBase}?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer')
    setSent(true)
  }
  const closeMenu = () => setMenuOpen(false)
  return <div className="site-shell">
    <div className="announcement"><span className="live-dot"/> MAKUTANO, MERU · OPEN DAILY FROM 7AM <a href="#contact">Plan something with us <ArrowUpRight size={12}/></a></div>
    <header className="header">
      <a className="brand" href="#top" aria-label="BOONY Studios home"><span className="brand-mark">B.</span><span className="brand-type">BOONY<span>PHOTOGRAPHY STUDIOS & EVENTS</span></span></a>
      <nav className={menuOpen?'nav nav-open':'nav'}>{nav.map(([label,href])=><a key={label} href={href} onClick={closeMenu}>{label}</a>)}<a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>Start a booking <ArrowUpRight size={15}/></a></nav>
      <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" aria-label={menuOpen?'Close menu':'Open menu'} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> THE ART OF KEEPING A MOMENT</div>
          <h1>Make every<br/>moment <em>matter.</em></h1>
          <p className="hero-intro">Photography, film and event production for the moments you'll want to return to. Made with intention in Meru.</p>
          <div className="hero-actions"><a className="button button-lime" href="#contact">Book your session <ArrowUpRight size={17}/></a><a className="text-link" href="#work"><span className="play-icon"><Play size={12} fill="currentColor"/></span> Explore our work</a></div>
          <div className="hero-foot"><div className="avatar-stack"><span> B </span><span> P </span><span> E </span></div><div><strong>One creative team.</strong><small>From the first frame to the final detail.</small></div><div className="hero-rating"><Star size={13} fill="currentColor"/> <b>5.0</b><small>43 reviews</small></div></div>
        </div>
        <div className="hero-visual">
          <img src={photos.hero} alt="Elegant wedding celebration captured in warm natural light" fetchPriority="high"/>
          <div className="hero-image-shade"/>
          <div className="image-index"><span>01</span><i/> 04 — THE STORIES WE TELL</div>
          <div className="hero-stamp"><span>BOONY</span><strong>STORIES<br/>WORTH<br/><i>KEEPING.</i></strong><small>MERU · KENYA</small></div>
          <div className="hero-caption"><span>01 / 04</span><span>THE CELEBRATION COLLECTION</span></div>
        </div>
        <a className="scroll-cue" href="#intro"><span>SCROLL TO DISCOVER</span><ArrowDown size={14}/></a>
      </section>

      <section className="intro section-pad" id="intro">
        <div className="section-kicker">01 / A LITTLE ABOUT US</div>
        <div className="intro-content"><h2>Not just pictures.<br/><em>Pieces of your story.</em></h2><div className="intro-right"><p>Some moments happen once. The quiet anticipation, the loud celebrations, the people who make it all mean something. We bring the eye, the craft and the crew to capture it all — beautifully.</p><a className="under-link" href="#approach">Get to know our approach <ArrowUpRight size={15}/></a></div></div>
        <div className="intro-stats"><div><strong>01</strong><span>One creative partner</span></div><div><strong>360°</strong><span>From photo to production</span></div><div><strong>7/7</strong><span>Here when moments happen</span></div><div><strong>5.0<span className="star-small">★</span></strong><span>Average client rating</span></div></div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-top"><div><div className="section-kicker">02 / SELECTED STORIES</div><h2>Seen through<br/><em>our lens.</em></h2></div><p>A few frames from the kind of stories we love to tell. Your story could be next.</p></div>
        <div className="gallery-filters">{['All','Weddings','Portraits','Events','Studio'].map(f=><button key={f} className={activeFilter===f?'filter active':'filter'} onClick={()=>setActiveFilter(f)}>{f}</button>)}</div>
        <div className="gallery-grid">{filtered.map((item,i)=><button key={item.title} className={`gallery-item ${item.size}`} onClick={()=>setSelectedPhoto(item)} aria-label={`View ${item.title}`}><img src={item.src} alt={item.title} loading="lazy"/><span className="gallery-overlay"><small>{item.type} / 0{i+1}</small><strong>{item.title}</strong><span className="gallery-arrow"><ArrowUpRight size={18}/></span></span></button>)}</div>
        <div className="gallery-note"><span>GOOD STORIES DESERVE TO BE SEEN.</span><a href="#contact">Let's create yours <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-top"><div><div className="section-kicker">03 / WHAT WE DO</div><h2>One team.<br/><em>Many possibilities.</em></h2></div><p>Whether it's one beautiful portrait or a full-scale event, we bring the right people and production together.</p></div>
        <div className="service-list">{services.map(s=><div className="service-row" key={s.no}><div className="service-no">{s.no}</div><div className="service-icon"><s.icon size={23} strokeWidth={1.5}/></div><div className="service-main"><h3>{s.title}</h3><p>{s.desc}</p></div><div className="service-tags">{s.tags.map(t=><span key={t}>{t}</span>)}</div><a href="#contact" className="service-arrow" aria-label={`Enquire about ${s.title}`}><ArrowUpRight size={20}/></a></div>)}</div>
        <div className="services-foot"><span>HAVE A DIFFERENT IDEA?</span><a href="#contact">Tell us what you're imagining <ArrowUpRight size={15}/></a></div>
      </section>

      <section className="approach" id="approach">
        <div className="approach-image"><img src={photos.camera} alt="Professional camera equipment ready for a shoot" loading="lazy"/><div className="approach-image-label">THE CRAFT BEHIND THE FRAME <span>— BOONY STUDIOS</span></div></div>
        <div className="approach-copy"><div className="section-kicker">04 / THE BOONY APPROACH</div><h2>Good work is<br/>never <em>an accident.</em></h2><p>It's in the preparation, the people, the timing and the details most people never see. We take the work seriously so you can be fully present in the moment.</p><div className="approach-points"><div><span>01</span><div><strong>We listen first.</strong><small>Your vision shapes the brief, not the other way around.</small></div></div><div><span>02</span><div><strong>We plan the details.</strong><small>The right crew, equipment and timing for your event.</small></div></div><div><span>03</span><div><strong>We deliver with care.</strong><small>Thoughtful editing and a finish worth keeping.</small></div></div></div><a href="#contact" className="button button-dark">Work with our team <ArrowUpRight size={16}/></a></div>
      </section>

      <section className="packages section-pad" id="packages">
        <div className="section-top"><div><div className="section-kicker">05 / MADE AROUND YOU</div><h2>Every story has<br/><em>its own shape.</em></h2></div><p>No two events are the same. Start with a direction; we'll shape the right coverage and production around your needs.</p></div>
        <div className="package-grid">{packages.map((p,i)=><article className={p.featured?'package-card featured':'package-card'} key={p.name}><div className="package-top"><span>0{i+1} / EXPERIENCE</span>{p.featured&&<span className="popular">MOST REQUESTED</span>}</div><h3>{p.name}</h3><p className="package-line">{p.line}</p><div className="package-rule"/><ul>{p.items.map(it=><li key={it}><Check size={14}/>{it}</li>)}</ul><div className="package-bottom"><small>{p.note}</small><a href="#contact" aria-label={`Enquire about ${p.name}`}><ArrowUpRight size={19}/></a></div></article>)}</div>
        <p className="package-disclaimer">Every quote is tailored to your date, location, coverage hours and add-ons. Contact us for a clear, itemised quotation.</p>
      </section>

      <section className="quote-band"><div className="quote-mark">“</div><blockquote>The best photographs don't just show you what happened. They bring you back to how it <em>felt.</em></blockquote><div className="quote-credit"><span/> THE BOONY POINT OF VIEW</div></section>

      <section className="faq section-pad"><div><div className="section-kicker">06 / GOOD TO KNOW</div><h2>A few things<br/><em>you may wonder.</em></h2><p className="faq-lead">A little clarity before we make something memorable together.</p></div><div className="faq-list">{[
        ['Where are you located?','Our studio is listed along the Meru–Nanyuki Highway in Makutano, Meru. We recommend confirming the exact meeting point when booking, as social listings may also reference Laare / Ndwara Mall.'],
        ['Can you cover events outside Meru?','Share your event location and date with us. We can discuss travel, crew requirements and the right coverage for your event.'],
        ['Do you offer drone coverage and livestreaming?','Yes. Drone coverage and multi-camera livestreaming can be discussed as add-ons, subject to event location, conditions and availability.'],
        ['How do I get a quotation?','Send us your event type, date, location, expected coverage and any add-ons. We will use those details to prepare a more useful quotation.'],
        ['Can I order prints and branded items?','Yes. Ask us about photo frames, custom T-shirt printing and branding for vehicles, bikes and laptops.']
      ].map(([q,a],i)=><div className={faqOpen===i?'faq-item open':'faq-item'} key={q}><button onClick={()=>setFaqOpen(faqOpen===i?-1:i)}><span>0{i+1}</span><strong>{q}</strong><Plus size={17}/></button>{faqOpen===i&&<p>{a}</p>}</div>)}</div></section>

      <section className="contact section-pad" id="contact">
        <div className="contact-head"><div className="section-kicker">07 / LET'S MAKE IT HAPPEN</div><h2>Tell us what<br/>you're <em>celebrating.</em></h2><p>Give us a few details. We'll take it from there.</p></div>
        <div className="contact-grid">
          <form className="enquiry-form" onSubmit={sendEnquiry}>
            <div className="form-heading"><span>YOUR ENQUIRY</span><span>01 — 05</span></div>
            <label>Your name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="What should we call you?"/></label>
            <div className="form-two"><label>What are we capturing?<select value={form.event} onChange={e=>setForm({...form,event:e.target.value})}><option>Wedding</option><option>Birthday / Celebration</option><option>Portrait session</option><option>Corporate event</option><option>Livestream / Conference</option><option>Printing & branding</option><option>Other</option></select></label><label>Event date<input type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label></div>
            <label>Where is it happening?<input value={form.location} onChange={e=>setForm({...form,location:e.target.value})} placeholder="Town, venue or area"/></label>
            <label>Anything else we should know?<textarea rows={3} value={form.details} onChange={e=>setForm({...form,details:e.target.value})} placeholder="Coverage hours, drone, livestream, sound, prints..."/></label>
            <button className="button button-lime form-submit" type="submit">Send enquiry on WhatsApp <ArrowUpRight size={17}/></button>
            {sent&&<p className="form-success"><Check size={14}/> Your WhatsApp enquiry is ready. Send it in WhatsApp to complete your request.</p>}
            <small className="form-privacy">No payment or booking is taken here. Your enquiry opens WhatsApp.</small>
          </form>
          <aside className="contact-aside">
            <div className="contact-card"><span className="contact-label">CALL OR WHATSAPP</span><a className="contact-number" href="tel:+254790903246">0790 903 246 <ArrowUpRight size={17}/></a><a className="whatsapp-link" href={`${waBase}?text=${encodeURIComponent('Hello BOONY Studios, I would like to make an enquiry.')}`} target="_blank" rel="noreferrer"><MessageCircle size={15}/> Chat with the studio</a><div className="contact-divider"/><span className="contact-label">FIND THE STUDIO</span><p className="address"><MapPin size={17}/> Meru–Nanyuki Highway,<br/>Makutano, Meru, Kenya</p><a className="map-link" href="https://www.google.com/maps/search/?api=1&query=BOONY+PHOTOGRAPHY+STUDIOS+AND+EVENTS+Makutano+Meru" target="_blank" rel="noreferrer">Open in Google Maps <ArrowUpRight size={14}/></a><div className="contact-divider"/><span className="contact-label">FOLLOW THE WORK</span><div className="social-links"><a href="https://www.facebook.com/search/top?q=boony%20photography" target="_blank" rel="noreferrer"><span><ArrowUpRight size={12}/></span> Facebook</a><a href="https://www.instagram.com/boony_photography/" target="_blank" rel="noreferrer"><Instagram size={15}/> Instagram</a></div></div>
            <div className="hours-card"><div className="hours-title"><Clock3 size={16}/> STUDIO HOURS <span>OPEN DAILY</span></div>{hours.map(([day,time])=><div className="hours-row" key={day}><span>{day}</span><strong>{time}</strong></div>)}<small>Hours may vary on public holidays and event days. Please confirm before travelling.</small></div>
          </aside>
        </div>
      </section>
    </main>

    <footer className="footer"><div className="footer-top"><a className="brand footer-brand" href="#top"><span className="brand-mark">B.</span><span className="brand-type">BOONY<span>PHOTOGRAPHY STUDIOS & EVENTS</span></span></a><p>Capturing moments.<br/><em>Creating memories.</em></p><a className="back-top" href="#top">BACK TO TOP <ArrowUpRight size={14}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BOONY PHOTOGRAPHY STUDIOS & EVENTS</span><span>MADE WITH INTENTION IN MERU, KENYA</span><span>PHOTOGRAPHY · FILM · EVENTS</span></div></footer>
    <a className="mobile-whatsapp" href={`${waBase}?text=${encodeURIComponent('Hello BOONY Studios, I would like to make an enquiry.')}`} target="_blank" rel="noreferrer"><MessageCircle size={18}/> WhatsApp the studio</a>
    {selectedPhoto&&<div className="lightbox" role="dialog" aria-modal="true" aria-label={selectedPhoto.title} onClick={()=>setSelectedPhoto(null)}><button className="lightbox-close" onClick={()=>setSelectedPhoto(null)} aria-label="Close image"><X/></button><img src={selectedPhoto.src} alt={selectedPhoto.title}/><div className="lightbox-caption"><span>{selectedPhoto.type}</span><strong>{selectedPhoto.title}</strong></div></div>}
  </div>
}
export default App