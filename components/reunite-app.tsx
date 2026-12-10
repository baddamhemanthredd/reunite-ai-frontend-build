'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ArrowDownLeft, ArrowRight, ArrowUpRight, Bell, Check, ChevronDown, CircleHelp, Clock3, Compass, FileCheck2, HeartHandshake, LayoutDashboard, MapPin, Menu, MessageSquareText, Package, Plus, Search, ShieldCheck, Sparkles, UserRound, Users, X } from 'lucide-react'

const nav = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Lost Items', href: '/lost-items', icon: Search },
  { label: 'Found Items', href: '/found-items', icon: Package },
  { label: 'Report Lost Item', href: '/report-lost', icon: Plus },
  { label: 'Report Found Item', href: '/report-found', icon: FileCheck2 },
  { label: 'AI Matches', href: '/matches', icon: Sparkles, badge: '3' },
  { label: 'Notifications', href: '/notifications', icon: Bell, badge: '2' },
]
const manage = [
  { label: 'Settings', href: '/settings', icon: Compass },
  { label: 'Agent Activity', href: '/agent-activity', icon: Users },
  { label: 'Ownership Verification', href: '/verification', icon: ShieldCheck },
  { label: 'Administration', href: '/admin', icon: LayoutDashboard },
]
const items = [
  { name: 'Wireless earbuds', type: 'Electronics', place: 'North Campus Library', when: 'Today, 10:42 AM', match: '94%', color: 'cyan', emoji: '◉', status: 'High match' },
  { name: 'Blue canvas backpack', type: 'Bags & luggage', place: 'Central Station · Platform 4', when: 'Today, 9:18 AM', match: '87%', color: 'blue', emoji: '▣', status: 'New report' },
  { name: 'Silver water bottle', type: 'Personal items', place: 'Riverside Mall · Food court', when: 'Yesterday, 6:30 PM', match: '76%', color: 'slate', emoji: '◍', status: 'Reviewing' },
]

const matchSamples = [
  {
    lostItem: 'Black wireless earbuds case',
    foundItem: 'Wireless earbuds in a charcoal case',
    place: 'North Campus Library · Main desk',
    match: '94%',
    color: 'cyan',
    emoji: '◉',
    reasons: ['Item type and color align', 'Same campus location', 'Reported 38 minutes apart'],
  },
  {
    lostItem: 'Navy canvas backpack',
    foundItem: 'Blue canvas backpack with silver zipper',
    place: 'Central Station · Platform 4',
    match: '87%',
    color: 'blue',
    emoji: '▣',
    reasons: ['Bag style and color align', 'Same station platform', 'Reported 22 minutes apart'],
  },
  {
    lostItem: 'Insulated steel water bottle',
    foundItem: 'Silver insulated bottle',
    place: 'Riverside Mall · Food court',
    match: '81%',
    color: 'slate',
    emoji: '◍',
    reasons: ['Item type aligns', 'Color and finish align', 'Same venue, same evening'],
  },
]

function Brand({ compact = false }: { compact?: boolean }) {
  return <Link href="/" className="brand"><span className="brand-mark"><HeartHandshake size={19} /></span>{!compact && <span>ReUnite<span className="brand-ai"> AI</span></span>}</Link>
}

function Landing() {
  return <div className="landing-shell">
    <header className="landing-nav"><Brand /><nav><a href="#how">How it works</a><a href="#impact">Our impact</a></nav><div className="landing-actions"><Link href="/login" className="text-link">Log in</Link><Link href="/signup" className="button button-primary">Get started <ArrowRight size={16}/></Link></div></header>
    <main>
      <section className="hero-section">
        <div className="hero-copy"><div className="eyebrow"><span className="live-dot"/> A smarter way to find what matters</div><h1>Lost Something?<br/><span>Let&apos;s Find It.</span></h1><p>ReUnite brings people and their lost belongings together. Report, discover, and reconnect with sample AI-style matching.</p><div className="hero-buttons"><Link href="/report-lost" className="button button-primary button-large">Report Lost Item <ArrowRight size={17}/></Link><Link href="/report-found" className="button button-quiet button-large">Report Found Item</Link></div><div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><div><strong>Sample community stories</strong><small>Illustrative demo content</small></div></div></div>
        <div className="hero-visual"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="visual-center"><div className="center-icon"><HeartHandshake size={43}/></div><span>Closer than you think</span></div><div className="float-card match-card"><div className="match-icon"><Sparkles size={16}/></div><div><strong>Possible match found</strong><small>Wireless earbuds · 94% match</small></div><span className="match-pip"/></div><div className="float-card return-card"><span className="return-icon"><Check size={16}/></span><div><strong>Back where it belongs</strong><small>North Campus · 2 hours ago</small></div></div><div className="map-label label-campus"><MapPin size={12}/> Campus library</div><div className="map-label label-station"><MapPin size={12}/> Central station</div></div>
      </section>
      <section className="trust-strip" id="impact"><span>MADE FOR EVERY PLACE PEOPLE GO</span><div><span>◈ &nbsp;Campuses</span><span>◉ &nbsp;Transit hubs</span><span>⌂ &nbsp;Malls & venues</span><span>✳ &nbsp;Communities</span></div></section>
      <section className="how-section" id="how"><div className="section-heading"><div className="eyebrow">A little less lost</div><h2>Reunions start with <span>one report.</span></h2><p>Everything you need to find a missing item or help someone else find theirs.</p></div><div className="steps-grid"><article><span className="step-icon"><FileCheck2/></span><small>01 / SHARE</small><h3>Tell us what’s missing</h3><p>Describe the item and where you last saw it. A few details go a long way.</p><Link href="/report-lost">Report a lost item <ArrowRight size={14}/></Link></article><article><span className="step-icon"><Sparkles/></span><small>02 / DISCOVER</small><h3>See how matching connects the dots</h3><p>This demo compares sample item details, locations, and timing to show how possible matches could be surfaced.</p><Link href="/matches">See how matching works <ArrowRight size={14}/></Link></article><article><span className="step-icon"><HeartHandshake/></span><small>03 / REUNITE</small><h3>Get it back, safely</h3><p>Verify ownership with private details, then coordinate a secure handoff.</p><Link href="/verification">Explore verification <ArrowRight size={14}/></Link></article></div></section>
      <section className="cta-band"><div><Sparkles size={18}/><span>YOUR COMMUNITY, A LITTLE MORE CONNECTED</span></div><h2>Ready to bring something back?</h2><p>Start with a report. Your next reunion might be closer than you think.</p><Link href="/signup" className="button button-primary">Join ReUnite AI <ArrowRight size={16}/></Link></section>
    </main><footer className="landing-footer"><Brand/><span>Demo prototype — sample stories, listings, and matches are illustrative; reports are not saved.</span><div><Link href="/login">Log in</Link><Link href="/signup">Create account</Link></div></footer>
  </div>
}

function AuthPage({ signup }: { signup: boolean }) {
  return <div className="auth-shell"><aside className="auth-aside"><Brand/><div className="auth-aside-content"><span className="eyebrow"><Sparkles size={14}/> GOOD THINGS FIND THEIR WAY</span><h1>Bring a little<br/>more <span>together.</span></h1><p>A missing item is more than a thing. It’s something that matters to someone. Let’s help it find its way home.</p><div className="auth-quote"><div className="quote-mark">“</div><p>I thought my grandmother’s ring was gone forever. ReUnite helped us find it the very next day.</p><span>— Maya R. · demo story</span></div></div><div className="auth-aside-footer">A kinder way to find what matters.</div></aside><main className="auth-main"><Link className="back-home" href="/"><ArrowDownLeft size={15}/> Back to home</Link><div className="auth-form-wrap"><div className="auth-mobile-brand"><Brand/></div><span className="eyebrow">{signup ? 'YOUR COMMUNITY IS WAITING' : 'WELCOME BACK'}</span><h2>{signup ? 'Create your account' : 'Good to see you again'}</h2><p>{signup ? 'Start finding what matters to you.' : 'Sign in to pick up where you left off.'}</p><p className="demo-auth-note">Demo access only. Sign-in and account creation are not connected.</p><form onSubmit={(e) => {e.preventDefault(); alert('Demo mode: account actions are not connected to a backend yet.')}}><label>Full name{signup && <input required placeholder="Alex Morgan" autoComplete="name"/>}</label><label>Email address<input required type="email" placeholder="you@example.com" autoComplete="email"/></label><label>Password<input required type="password" placeholder="At least 8 characters" autoComplete={signup ? 'new-password' : 'current-password'}/></label>{!signup && <div className="auth-extra"><label className="check-label"><input type="checkbox"/> Remember me</label><a href="#forgot">Forgot password?</a></div>}<button className="button button-primary auth-submit" type="submit">{signup ? 'Create account' : 'Sign in'} <ArrowRight size={16}/></button></form><div className="auth-switch">{signup ? 'Already have an account?' : 'New to ReUnite?'} <Link href={signup ? '/login' : '/signup'}>{signup ? 'Sign in' : 'Create an account'}</Link></div><div className="demo-note"><ShieldCheck size={15}/> Frontend demo — your details are not sent or stored.</div></div></main></div>
}

function Metric({ label, value, change, icon: Icon }: { label: string; value: string; change: string; icon: typeof Package }) { return <div className="metric-card"><div className="metric-top"><span>{label}</span><span className="metric-icon"><Icon size={17}/></span></div><div className="metric-value">{value}</div><div className="metric-change"><ArrowUpRight size={13}/> {change}</div></div> }

function ItemCard({ item, index = 0 }: { item: typeof items[number]; index?: number }) { return <article className="item-card"><div className={`item-image ${item.color}`}><span>{item.emoji}</span><span className="item-tag">{item.status}</span><span className="image-glow"/></div><div className="item-content"><div className="item-category">{item.type}</div><h3>{item.name}</h3><div className="item-location"><MapPin size={13}/>{item.place}</div><div className="item-foot"><span><Clock3 size={13}/>{item.when}</span><span className="similarity"><Sparkles size={13}/>{item.match} match</span></div><Link href={`/verification?item=${index}`} className="item-view">View details <ArrowRight size={14}/></Link></div></article> }

function ReportForm({ found = false }: { found?: boolean }) {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [attempted, setAttempted] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageError, setImageError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [photoName, setPhotoName] = useState('')
  const title = found ? 'Report a found item' : 'Report a lost item'

  useEffect(() => () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview)
  }, [imagePreview])

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    setImageError('')
    setImagePreview(null)
    setPhotoName('')
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setImageError('Choose a JPG, PNG, or WEBP image.')
      event.currentTarget.value = ''
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setImageError('That image is larger than 5 MB. Choose a smaller file.')
      event.currentTarget.value = ''
      return
    }
    setPhotoName(file.name)
    setImagePreview(URL.createObjectURL(file))
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAttempted(true)
    setSubmitError('')
    if (!event.currentTarget.reportValidity()) return
    setAttempted(false)
    setIsSubmitting(true)
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 650))
      setSubmitted(true)
    } catch {
      setSubmitError('Your report could not be prepared. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return <div className="content-page">
    <PageHeading eyebrow={found ? 'HELP SOMEONE REUNITE' : 'LET’S FIND IT'} title={title} description={found ? 'A few details can help this item find its way back to its owner.' : 'Tell us what went missing. The more details you share, the better we can match it.'}/>
    <div className="report-layout">
      <form className="panel report-form" onSubmit={handleSubmit} onInvalid={(event) => { setAttempted(true); if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement || event.target instanceof HTMLTextAreaElement) event.target.setAttribute('aria-invalid', 'true') }} onInput={(event) => { const field = event.target; if ((field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) && field.validity.valid) field.removeAttribute('aria-invalid') }} noValidate aria-busy={isSubmitting} aria-describedby={attempted ? 'form-validation-note' : undefined}>
        <div className="report-form-intro"><span className="required-note"><span aria-hidden="true">*</span> Required fields</span><p>Your report stays in this demo session and is not sent anywhere.</p></div>
        <div className="image-upload">
          <label htmlFor="report-image">Item photo <span>Optional · JPG, PNG, or WEBP · Up to 5 MB</span></label>
          <input id="report-image" type="file" accept="image/jpeg,image/png,image/webp" aria-describedby={imageError ? 'image-error' : 'image-help'} onChange={handleImageChange}/>
          <span id="image-help" className="field-hint">A clear photo can make an item easier to recognize.</span>
          {imageError && <p id="image-error" className="form-error" role="alert">{imageError}</p>}
          {imagePreview && <div className="image-preview-wrap"><img className="image-preview" src={imagePreview} alt={`Preview of ${photoName}`}/><span className="photo-file-name">{photoName}</span><button className="remove-photo" type="button" onClick={() => { setImagePreview(null); setPhotoName(''); const input = document.getElementById('report-image') as HTMLInputElement | null; if (input) input.value = '' }}>Remove photo</button></div>}
        </div>
        <div className="form-section">
          <div className="form-section-heading"><span>01</span><div><h3>Item details</h3><p>Start with the basics</p></div></div>
          <div className="form-grid">
            <label htmlFor="item-name"><span className="form-label-text">Item name <span className="required-mark" aria-hidden="true">*</span></span><input id="item-name" name="itemName" required maxLength={100} autoComplete="off" placeholder="e.g. Black leather wallet" aria-describedby="item-name-hint"/><small id="item-name-hint" className="field-hint">Use a short, recognizable name.</small></label>
            <label htmlFor="item-category"><span className="form-label-text">Category <span className="required-mark" aria-hidden="true">*</span></span><select id="item-category" name="category" required defaultValue=""><option value="" disabled>Select a category</option><optgroup label="Everyday essentials"><option>Electronics</option><option>Bags & luggage</option><option>Clothing & accessories</option><option>Personal items</option><option>Keys & cards</option></optgroup><optgroup label="Other"><option>Other</option></optgroup></select></label>
            <label className="full-field" htmlFor="item-description"><span className="form-label-text">Description <span className="required-mark" aria-hidden="true">*</span></span><textarea id="item-description" name="description" required minLength={10} maxLength={600} placeholder="Color, brand, distinctive marks, or anything else that could help identify it…" rows={4} aria-describedby="description-hint"/><small id="description-hint" className="field-hint">Avoid sharing private identifying details. 10–600 characters.</small></label>
          </div>
        </div>
        <div className="form-section">
          <div className="form-section-heading"><span>02</span><div><h3>Where & when</h3><p>Help us narrow down the search</p></div></div>
          <div className="form-grid">
            <label htmlFor="item-location"><span className="form-label-text">Location <span className="required-mark" aria-hidden="true">*</span></span><input id="item-location" name="location" required maxLength={160} autoComplete="off" placeholder="e.g. North Campus Library" aria-describedby="location-hint"/><small id="location-hint" className="field-hint">Use a public place or nearby landmark.</small></label>
            <label htmlFor="item-date"><span className="form-label-text">Date {found ? 'found' : 'last seen'} <span className="required-mark" aria-hidden="true">*</span></span><input id="item-date" name="date" required type="date" max={new Date().toISOString().slice(0, 10)} aria-describedby="date-hint"/><small id="date-hint" className="field-hint">Choose today or an earlier date.</small></label>
          </div>
        </div>
        <div className="form-section">
          <div className="form-section-heading"><span>03</span><div><h3>Contact & handoff</h3><p>Share a safe way to reach you</p></div></div>
          <div className="form-grid">
            <label htmlFor="contact-email"><span className="form-label-text">Contact email <span className="required-mark" aria-hidden="true">*</span></span><input id="contact-email" name="email" required type="email" maxLength={254} autoComplete="email" placeholder="you@example.com"/></label>
            <label htmlFor="handoff-method">Preferred handoff<select id="handoff-method" name="handoff" defaultValue="Public pickup point"><option>Public pickup point</option><option>Campus / venue help desk</option><option>Message first</option></select></label>
          </div>
        </div>
        {attempted && <p id="form-validation-note" className="validation-note" role="status">Please review any highlighted required fields before submitting.</p>}
        {submitError && <p className="form-error" role="alert">{submitError}</p>}
        {submitted && <div className="success-message" role="status"><Check size={16}/> Demo report submitted. It’s visible in this session only — no data is saved.</div>}
        <div className="form-actions"><span><ShieldCheck size={15}/> Your contact details stay private.</span><button className="button button-primary" type="submit" disabled={isSubmitting || submitted} aria-live="polite">{isSubmitting ? <><span className="submit-spinner" aria-hidden="true"/> Submitting…</> : submitted ? <><Check size={15}/> Report submitted</> : <>Submit report <ArrowRight size={15}/></>}</button></div>
      </form>
      <aside className="panel report-aside"><div className="tip-icon"><Sparkles size={19}/></div><h3>Help us find the right match</h3><p>Our demo matching looks at a few simple details to find similar reports.</p><div className="tip-row"><span>01</span><p><strong>Be specific</strong><br/>Brand, color, and unique details help.</p></div><div className="tip-row"><span>02</span><p><strong>Add a location</strong><br/>A nearby landmark is useful too.</p></div><div className="tip-row"><span>03</span><p><strong>Keep secrets private</strong><br/>Save a unique detail to verify ownership.</p></div><div className="privacy-box"><ShieldCheck size={16}/><span>Don’t include serial numbers, home addresses, or sensitive personal information.</span></div></aside>
    </div>
  </div>
}

function PageHeading({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) { return <div className="page-heading"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>{action}</div> }

function Dashboard() { return <div className="content-page"><div className="welcome-row"><div><span className="eyebrow">MONDAY, OCTOBER 20, 2025</span><h1>Good morning, Alex <span className="wave">✳</span></h1><p>Here’s what’s happening in your community today.</p></div><Link href="/report-lost" className="button button-primary"><Plus size={16}/> Create a report</Link></div><div className="metrics-grid"><Metric label="Your open reports" value="02" change="1 new update" icon={FileCheck2}/><Metric label="Potential matches" value="03" change="2 found today" icon={Sparkles}/><Metric label="Community reunions" value="128" change="12% this month" icon={HeartHandshake}/><Metric label="Reports nearby" value="24" change="Within 5 miles" icon={MapPin}/></div><div className="dashboard-grid"><section className="panel recent-panel"><div className="panel-heading"><div><h2>Recent reports</h2><p>Items that could be close to yours</p></div><Link href="/lost-items">View all <ArrowRight size={14}/></Link></div><div className="dashboard-item-list">{items.map((item,i)=><div className="dashboard-item" key={item.name}><span className={`mini-item ${item.color}`}>{item.emoji}</span><div className="dashboard-item-copy"><strong>{item.name}</strong><span><MapPin size={12}/>{item.place}</span></div><span className="similarity">{item.match}</span><Link aria-label={`View ${item.name}`} href={`/verification?item=${i}`}><ArrowRight size={15}/></Link></div>)}</div></section><section className="panel match-panel"><div className="panel-heading"><div><h2>AI found a connection</h2><p>One promising match for your report</p></div><span className="match-spark"><Sparkles size={16}/></span></div><div className="match-preview"><div className="match-preview-image">◉</div><div><span className="eyebrow">94% SIMILARITY</span><h3>Wireless earbuds</h3><p>Reported at North Campus Library</p></div></div><div className="match-explanation"><Sparkles size={14}/><span>Color, item type, and location align with your report.</span></div><Link href="/matches" className="button button-outline match-action">Review this match <ArrowRight size={15}/></Link></section></div><section className="quick-actions"><h2>What would you like to do?</h2><div><Link href="/report-lost"><span><Search/></span><div><strong>Report something lost</strong><small>Let your community help find it</small></div><ArrowRight/></Link><Link href="/report-found"><span><Package/></span><div><strong>Report something found</strong><small>Help an item get back home</small></div><ArrowRight/></Link><Link href="/found-items"><span><Compass/></span><div><strong>Browse found items</strong><small>See what’s been turned in nearby</small></div><ArrowRight/></Link></div></section></div> }

function Listing({ found = false }: { found?: boolean }) { const [filter,setFilter]=useState('All items'); const [query,setQuery]=useState(''); const filtered=items.filter(i=>(filter==='All items'||i.type===filter)&&i.name.toLowerCase().includes(query.toLowerCase())); return <div className="content-page"><PageHeading eyebrow={found?'COMMUNITY FINDS':'COMMUNITY SEARCH'} title={found?'Found items':'Lost items'} description={found?'Items recently found and reported by your community.':'Browse recent lost item reports from your community.'} action={<Link href={found?'/report-found':'/report-lost'} className="button button-primary"><Plus size={15}/> Report an item</Link>}/><div className="listing-tools"><label className="search-control"><Search size={17}/><input aria-label="Search items" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search items, places…"/></label><select aria-label="Filter category" value={filter} onChange={e=>setFilter(e.target.value)}><option>All items</option><option>Electronics</option><option>Bags & luggage</option><option>Personal items</option></select><button className="button button-outline"><MapPin size={15}/> Nearby</button></div><div className="result-line"><span>Showing <strong>{filtered.length} reports</strong></span><span>Recently updated <ChevronDown size={14}/></span></div><div className="item-grid">{filtered.map((item,i)=><ItemCard key={item.name} item={item} index={i}/>)}</div>{filtered.length===0&&<div className="empty-results"><Search size={25}/><strong>No matching items</strong><span>Try a different search or category.</span></div>}<div className="demo-disclaimer"><Sparkles size={14}/> Demo data for illustration. Listings are not connected to a live service.</div></div> }

function Matches() {
  return <div className="content-page"><PageHeading eyebrow="A LITTLE MAGIC, A LOT OF DETAILS" title="AI matches" description="Sample connections between lost and found reports. No live AI service is connected." action={<span className="demo-pill"><Sparkles size={14}/> Demo Data</span>}/><div className="match-summary"><span className="match-spark"><Sparkles size={18}/></span><div><strong>3 sample connections</strong><span>Illustrative examples compare item type, color, timing, and location.</span></div></div><div className="match-list">{matchSamples.map((match,i)=><div className="panel match-card-wide" key={match.lostItem}><div className={`match-side-image ${match.color}`}>{match.emoji}</div><div className="match-info"><span className="eyebrow">POTENTIAL MATCH · {match.match}</span><h2>{match.lostItem}</h2><p><MapPin size={14}/><span>Found report: {match.foundItem} · {match.place}</span></p><div className="match-tags">{match.reasons.map((reason)=><span key={reason}><Check size={12}/> {reason}</span>)}</div></div><Link href={`/verification?item=${i}`} className="button button-outline">Review match <ArrowRight size={14}/></Link></div>)}</div><div className="demo-disclaimer"><CircleHelp size={14}/> Sample records and similarity scores are illustrative demo data, not generated by a live AI service.</div></div>
}

function Notifications() { return <div className="content-page"><PageHeading eyebrow="STAY IN THE LOOP" title="Notifications" description="Updates on your reports, matches, and community activity." action={<button className="button button-outline">Mark all as read</button>}/><div className="notification-list">{[{icon:Sparkles,title:'A strong match was found',body:'Wireless earbuds may match your lost item report.',time:'12 minutes ago',href:'/matches',unread:true},{icon:Package,title:'New item found nearby',body:'A blue canvas backpack was reported at Central Station.',time:'1 hour ago',href:'/found-items',unread:true},{icon:ShieldCheck,title:'Verification reminder',body:'Add a private ownership detail to your open report.',time:'Yesterday',href:'/verification',unread:false},{icon:HeartHandshake,title:'Community reunion',body:'Someone near you successfully reunited with their keys.',time:'2 days ago',href:'/dashboard',unread:false}].map((n,i)=><Link href={n.href} className={`notification-row ${n.unread?'unread':''}`} key={n.title}><span className="notification-icon"><n.icon size={17}/></span><span className="notification-copy"><strong>{n.title}</strong><span>{n.body}</span><small>{n.time}</small></span>{n.unread&&<span className="unread-dot"/>}<ArrowRight size={15}/></Link>)}</div></div> }

function Verification() { const [sent,setSent]=useState(false); return <div className="content-page"><PageHeading eyebrow="PRIVACY FIRST, ALWAYS" title="Verify ownership" description="Confirm an item is yours with details only the owner would know."/><div className="verification-layout"><section className="panel verification-panel"><div className="verify-badge"><ShieldCheck size={22}/></div><h2>Is this your item?</h2><p>Choose a possible match and share one private detail. We’ll never show this information publicly.</p><form onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Possible match<select defaultValue="Wireless earbuds · North Campus Library"><option>Wireless earbuds · North Campus Library</option><option>Blue canvas backpack · Central Station</option><option>Silver water bottle · Riverside Mall</option></select></label><label>Which detail can confirm it’s yours?<input required placeholder="e.g. A sticker on the inside of the case"/></label><label>How can we contact you?<input required type="email" placeholder="you@example.com"/></label><button className="button button-primary" type="submit"><ShieldCheck size={16}/> Submit verification</button>{sent&&<div className="success-message"><Check size={16}/> Demo verification submitted. No personal details were stored.</div>}</form></section><aside className="panel verify-help"><h3>How safe handoffs work</h3>{['Share a detail that isn’t visible in the listing.','Our team reviews your claim against the original report.','Once confirmed, coordinate a public handoff.'].map((s,i)=><div className="verify-step" key={s}><span>{i+1}</span><p>{s}</p></div>)}<div className="privacy-box"><ShieldCheck size={17}/><span>Never share passwords, payment details, or full home addresses to claim an item.</span></div></aside></div></div> }

function Admin() { const rows=[['RPT-2481','Wireless earbuds','North Campus Library','Today, 10:42','Under review'],['RPT-2480','Blue canvas backpack','Central Station','Today, 9:18','New'],['RPT-2479','Silver water bottle','Riverside Mall','Yesterday','Matched'],['RPT-2478','Set of keys','Westfield entrance','Yesterday','Resolved']]; return <div className="content-page"><PageHeading eyebrow="OPERATIONS OVERVIEW" title="Admin dashboard" description="A clear view of reports and reunions across your community." action={<span className="demo-pill"><Users size={14}/> Admin demo</span>}/><div className="metrics-grid"><Metric label="Open reports" value="42" change="8 need review" icon={FileCheck2}/><Metric label="Potential matches" value="18" change="6 new today" icon={Sparkles}/><Metric label="Reunited this month" value="126" change="+14% vs last month" icon={HeartHandshake}/><Metric label="Active agents" value="09" change="Across 4 locations" icon={Users}/></div><div className="panel admin-table-panel"><div className="panel-heading"><div><h2>Recent reports</h2><p>Manage and review community submissions</p></div><button className="button button-outline"><Search size={14}/> Search reports</button></div><div className="table-wrap"><table><thead><tr><th>Report ID</th><th>Item</th><th>Location</th><th>Reported</th><th>Status</th><th></th></tr></thead><tbody>{rows.map((r,i)=><tr key={r[0]}><td className="table-id">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td><span className={`status-pill status-${i}`}>{r[4]}</span></td><td><Link href="/verification" aria-label={`Review ${r[0]}`}><ArrowRight size={15}/></Link></td></tr>)}</tbody></table></div><div className="demo-disclaimer"><Sparkles size={14}/> Illustrative dashboard — demo data only.</div></div><div className="dashboard-grid"><div className="panel admin-note"><h3>Review queue</h3><p>8 reports are waiting for an initial review. Prioritize reports with possible ownership claims.</p><Link href="/agent-activity">View agent activity <ArrowRight size={14}/></Link></div><div className="panel admin-note"><h3>Community health</h3><p>Reports across campuses, transit hubs, and public venues are trending up this month.</p><Link href="/lost-items">Browse reports <ArrowRight size={14}/></Link></div></div></div> }

function AgentActivity() { const activity=[['JM','Jordan M.','North Campus Library','Reviewed 4 lost reports','9:42 AM','Review'],['SK','Sam K.','Central Station','Verified ownership claim','9:15 AM','Verified'],['AR','Avery R.','Riverside Mall','Logged found item','8:50 AM','Reported'],['JM','Jordan M.','North Campus Library','Completed safe handoff','Yesterday','Reunited']]; return <div className="content-page"><PageHeading eyebrow="ON THE GROUND" title="Agent activity" description="A transparent view of the people helping your community reunite." action={<span className="demo-pill"><Users size={14}/> Demo agents</span>}/><div className="agent-stats"><div className="panel"><span className="metric-icon"><Users size={17}/></span><strong>09</strong><small>Active agents</small></div><div className="panel"><span className="metric-icon"><FileCheck2 size={17}/></span><strong>24</strong><small>Reports reviewed today</small></div><div className="panel"><span className="metric-icon"><HeartHandshake size={17}/></span><strong>12</strong><small>Items reunited this week</small></div></div><section className="panel activity-panel"><div className="panel-heading"><div><h2>Recent activity</h2><p>Latest updates from ReUnite community agents</p></div><button className="button button-outline">All locations <ChevronDown size={14}/></button></div><div className="activity-list">{activity.map((a,i)=><div className="activity-row" key={i}><span className="agent-avatar">{a[0]}</span><div className="activity-copy"><strong>{a[1]} <span>{a[3]}</span></strong><p><MapPin size={12}/>{a[2]}</p></div><span className={`activity-status activity-${i}`}>{a[5]}</span><time>{a[4]}</time></div>)}</div><div className="demo-disclaimer"><Sparkles size={14}/> Agent activity is illustrative demo content.</div></section></div> }

function Settings() { return <div className="content-page"><PageHeading eyebrow="YOUR WORKSPACE" title="Settings" description="Manage your profile and notification preferences."/><section className="panel settings-panel"><h2>Profile preferences</h2><p>These controls are a frontend demo and do not save changes.</p><label>Display name<input defaultValue="Alex Morgan" autoComplete="name"/></label><label>Email address<input defaultValue="alex@example.com" type="email" autoComplete="email"/></label><label className="settings-toggle"><input type="checkbox" defaultChecked/> Email me about possible matches</label><label className="settings-toggle"><input type="checkbox" defaultChecked/> Notify me about nearby found items</label><button className="button button-primary" type="button">Save preferences</button></section></div> }

function AppShell({ children, title }: { children: React.ReactNode; title: string }) { const pathname=usePathname(); const [open,setOpen]=useState(false); return <div className="app-shell"><aside className={`sidebar ${open?'sidebar-open':''}`}><div className="sidebar-brand"><Brand/><button className="mobile-close" onClick={()=>setOpen(false)} aria-label="Close navigation"><X/></button></div><div className="workspace-select"><span className="workspace-avatar">N</span><span><strong>North Campus</strong><small>Community workspace</small></span><ChevronDown size={15}/></div><div className="nav-caption">WORKSPACE</div><nav className="side-nav">{nav.map(n=><Link key={n.href} href={n.href} onClick={()=>setOpen(false)} className={pathname===n.href?'active':''}><n.icon size={17}/><span>{n.label}</span>{n.badge&&<i>{n.badge}</i>}</Link>)}</nav><div className="nav-caption manage-caption">MANAGE</div><nav className="side-nav">{manage.map(n=><Link key={n.href} href={n.href} onClick={()=>setOpen(false)} className={pathname===n.href?'active':''}><n.icon size={17}/><span>{n.label}</span></Link>)}</nav><div className="sidebar-bottom"><div className="help-card"><span><CircleHelp size={17}/></span><strong>Need a hand?</strong><p>Our team is here to help you reconnect.</p><a href="mailto:help@reunite.example">Get support <ArrowRight size={13}/></a></div><div className="profile-row"><span className="profile-avatar">AM</span><span><strong>Alex Morgan</strong><small>Community member</small></span><button aria-label="Profile menu"><Menu size={16}/></button></div></div></aside>{open&&<button className="sidebar-scrim" onClick={()=>setOpen(false)} aria-label="Close navigation"/>}<main className="app-main"><div className="demo-mode-banner" role="status"><Sparkles size={14} aria-hidden="true"/><span><strong>Demo environment.</strong> All pages show sample data. Reports submit in this session only; settings, verification, and matching are not connected to live services.</span></div><header className="topbar"><button className="menu-toggle" onClick={()=>setOpen(true)} aria-label="Open navigation"><Menu/></button><div className="breadcrumbs"><span>Workspace</span><span>/</span><strong>{title}</strong></div><div className="topbar-actions"><button className="topbar-icon" aria-label="Search"><Search size={17}/></button><Link className="topbar-icon bell-link" href="/notifications" aria-label="Notifications"><Bell size={17}/><i/></Link><span className="topbar-divider"/><span className="topbar-avatar">AM</span></div></header>{children}<footer className="app-footer"><span>ReUnite AI <b>·</b> A little more connected.</span><span>Demo workspace <i/> Demo data only</span></footer></main></div> }

export default function ReUniteApp() { const pathname=usePathname()||'/'; if(pathname==='/')return <Landing/>; if(pathname==='/login')return <AuthPage signup={false}/>; if(pathname==='/signup')return <AuthPage signup/>; const routeMap:Record<string,{title:string;view:React.ReactNode}>={ '/dashboard':{title:'Overview',view:<Dashboard/>},'/report-lost':{title:'Report lost item',view:<ReportForm/>},'/report-found':{title:'Report found item',view:<ReportForm found/>},'/lost-items':{title:'Lost items',view:<Listing/>},'/found-items':{title:'Found items',view:<Listing found/>},'/matches':{title:'AI matches',view:<Matches/>},'/notifications':{title:'Notifications',view:<Notifications/>},'/verification':{title:'Ownership Verification',view:<Verification/>},'/settings':{title:'Settings',view:<Settings/>},'/admin':{title:'Administration',view:<Admin/>},'/agent-activity':{title:'Agent activity',view:<AgentActivity/>} }; const route=routeMap[pathname]||routeMap['/dashboard']; return <AppShell title={route.title}>{route.view}</AppShell> }
