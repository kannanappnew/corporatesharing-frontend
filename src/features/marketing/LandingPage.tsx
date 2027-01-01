import "./landing.css";

type Props = { onEnter: () => void };

const capabilities = [
  { n: "01", title: "Property & portfolio", copy: "Bring buildings, units, leases and occupancy into one clear operating picture.", mark: "⌂" },
  { n: "02", title: "Workspaces & bookings", copy: "Make every desk, room and shared space easier to discover, reserve and manage.", mark: "▦" },
  { n: "03", title: "Community experience", copy: "Give residents, tenants and members a simpler way to connect with their place.", mark: "◌" },
  { n: "04", title: "Finance & operations", copy: "Connect service, maintenance, vendors and financial control across your portfolio.", mark: "↗" }
];

export default function LandingPage({ onEnter }: Props) {
  return <main className="landing">
    <nav className="landing-nav">
      <a className="landing-brand" href="#home"><span className="landing-mark">✳</span><span>corporate<span>sharing</span><small>PROPERTY OPERATIONS</small></span></a>
      <div className="landing-links"><a href="#platform">Platform</a><a href="#industries">Industries</a><a href="#approach">Our approach</a></div>
      <div className="landing-nav-actions"><button className="landing-login" onClick={onEnter}>Sign in</button><button className="landing-cta" onClick={onEnter}>Explore the demo <span>↗</span></button></div>
    </nav>
    <section className="landing-hero" id="home">
      <div className="hero-copy">
        <div className="landing-eyebrow"><i/> A BETTER WAY TO MANAGE EVERY PLACE</div>
        <h1>Places work<br/>better <em>together.</em></h1>
        <p className="hero-lede">One connected platform for the people, properties and everyday experiences that make a place work.</p>
        <div className="hero-actions"><button className="hero-primary" onClick={onEnter}>Explore the platform <span>↗</span></button><a href="#platform" className="hero-secondary">Discover what’s possible <span>↓</span></a></div>
        <div className="hero-proof"><div className="proof-avatars"><i>PM</i><i>OW</i><i>FM</i></div><span>One connected view.<br/><b>Every stakeholder in sync.</b></span></div>
      </div>
      <div className="hero-visual">
        <img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1500&q=85" alt="Thoughtfully designed contemporary collaborative workspace"/>
        <div className="visual-caption"><span>THE MODERN WORKPLACE</span><b>Designed around people.</b></div>
        <div className="floating-stat"><span className="stat-icon">⌖</span><div><small>CONNECTED OPERATIONS</small><b>One view of every place</b><span>Property · People · Performance</span></div><i>↗</i></div>
        <div className="hero-index">01 <span>—</span> 04</div>
      </div>
      <div className="hero-bottom"><span>BUILT FOR THE COMPLEXITY OF REAL PLACES</span><span>RESIDENTIAL　·　COMMERCIAL　·　WORKSPACE　·　COMMUNITY</span></div>
    </section>
    <section className="landing-intro" id="approach"><div className="intro-label"><span>01 / THE BIGGER PICTURE</span><i/></div><div className="intro-content"><h2>From scattered systems<br/>to a <em>shared perspective.</em></h2><p>Buildings are more than assets. They are living environments shaped by people, services, spaces and decisions. Corporate Sharing brings those moving parts into one thoughtful operating experience.</p><button onClick={onEnter}>See the workspace <span>↗</span></button></div><div className="intro-aside"><span>ONE PLATFORM</span><b>Many places.<br/>Many roles.<br/>One connected story.</b><small>Designed to scale from a single property to a diverse, multi-location portfolio.</small></div></section>
    <section className="capabilities-section" id="platform"><div className="cap-heading"><div><span className="landing-eyebrow">02 / THE PLATFORM</span><h2>Everything has<br/>a place <em>here.</em></h2></div><p>Purposeful tools for the everyday work of running, caring for and experiencing a place.</p></div><div className="cap-grid">{capabilities.map(item=><article className="cap-card" key={item.n}><div className="cap-top"><span>{item.n} / 04</span><b>{item.mark}</b></div><h3>{item.title}</h3><p>{item.copy}</p><button onClick={onEnter} aria-label={`Explore ${item.title}`}>Explore <span>↗</span></button></article>)}</div></section>
    <section className="industries-section" id="industries"><div className="industry-image"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85" alt="Contemporary residential and mixed-use architecture"/><span>PLACES ARE DIFFERENT. OPERATIONS SHOULD ADAPT.</span></div><div className="industry-copy"><span className="landing-eyebrow">03 / BUILT FOR MANY WORLDS</span><h2>One foundation.<br/><em>Every kind of place.</em></h2><p>Adapt the experience to the way each property, community and portfolio actually works — without losing the bigger picture.</p><div className="industry-list"><span>Residential communities <b>↗</b></span><span>Commercial buildings & malls <b>↗</b></span><span>Coworking & business parks <b>↗</b></span><span>Campuses & mixed-use portfolios <b>↗</b></span></div></div></section>
    <section className="landing-final"><span className="landing-eyebrow">04 / EXPERIENCE CORPORATE SHARING</span><h2>Make every place<br/>work <em>as one.</em></h2><p>Explore the first interactive workspace experience.</p><button onClick={onEnter}>Enter the demo workspace <span>↗</span></button><small>Illustrative demo environment · No real transactions</small></section>
    <footer className="landing-footer"><a className="landing-brand" href="#home"><span className="landing-mark">✳</span><span>corporate<span>sharing</span><small>PROPERTY OPERATIONS</small></span></a><span>Property operations, in harmony.</span><span>© 2027 Corporate Sharing</span></footer>
  </main>;
}