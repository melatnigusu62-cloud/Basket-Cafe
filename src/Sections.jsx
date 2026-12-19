import React from "react";
export function Icons(){return (<svg className="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <symbol id="arrow" viewBox="0 0 24 24"><path d="M4 12h15m-6-6 6 6-6 6"/></symbol>
    <symbol id="pin" viewBox="0 0 24 24"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></symbol>
    <symbol id="cup" viewBox="0 0 24 24"><path d="M4 10h13v4a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-4Zm13 1h2a3 3 0 0 1 0 6h-3M8 3c-2 2 2 3 0 5m5-5c-2 2 2 3 0 5"/></symbol>
    <symbol id="menu-icon" viewBox="0 0 24 24"><path d="M3 7h18M3 12h18M3 17h18"/></symbol>
    <symbol id="close" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></symbol>
  </svg>);}
export function Hero(){return (<section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero-photo" role="img" aria-label="Barista pouring milk into a cup of coffee"></div>
      <div className="hero-shade"></div>
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="line"></span> Welcome to Basket Cafe</p>
          <h1 id="hero-title">A modern café<br />in <em>Injibara.</em></h1>
          <p className="hero-description">A welcoming place for good coffee, great company, and moments worth staying for.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#menu">Explore the menu <svg className="icon"><use href="#arrow"/></svg></a>
            <a className="button button-outline" href="#visit"><svg className="icon"><use href="#pin"/></svg> Plan your visit</a>
          </div>
        </div>
        <p className="hero-motto"><span className="motto-dot"></span> Coffee. Focus. Game. Repeat.</p>
      </div>
      <div className="hero-stamp" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <defs><path id="stamp-ring" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0"/></defs>
          <circle cx="60" cy="60" r="58" className="stamp-border"/>
          <text><textPath href="#stamp-ring" startOffset="0%">BASKET CAFE • INJIBARA • BASKET CAFE • INJIBARA • </textPath></text>
          <svg x="40" y="40" width="40" height="40" viewBox="0 0 24 24"><use href="#cup"/></svg>
        </svg>
      </div>
    </section>);}
export function Story(){return (<section className="story-section" id="story" aria-labelledby="story-title">
      <div className="container story-grid">
        <div className="story-image"><img src="assets/cafe-room.jpg" alt="A warmly lit café interior, shown for atmosphere inspiration" loading="lazy" /><span>Atmosphere inspiration</span></div>
        <div className="story-copy">
          <p className="eyebrow hero-eyebrow"><span className="line"></span> Our story</p>
          <h2 id="story-title">Made for<br /><em>good company.</em></h2>
          <p>Basket Cafe brings a modern café spirit to Injibara. Whether you’re stopping by for coffee or meeting friends, you’re welcome here.</p>
          <p className="story-motto">“All customers are V.I.P.”</p>
          <a className="text-button light-link" href="#visit">Visit Basket Cafe <svg className="icon"><use href="#arrow"/></svg></a>
        </div>
      </div>
    </section>);}
export function Visit(){return (<section className="visit-section light-section" id="visit" aria-labelledby="visit-title">
      <div className="container visit-inner">
        <div>
          <p className="eyebrow section-eyebrow"><span className="line"></span> Visit us</p>
          <h2 id="visit-title">Find us in <em>Injibara.</em></h2>
          <p className="visit-location"><svg className="icon"><use href="#pin"/></svg> Injibara, Ethiopia</p>
        </div>
        <a className="button button-dark" href="https://www.google.com/maps/search/?api=1&amp;query=Basket+Cafe+Injibara+Ethiopia" target="_blank" rel="noopener noreferrer">Search on Google Maps <svg className="icon"><use href="#arrow"/></svg></a>
      </div>
    </section>);}
export function Footer(){return (<footer className="site-footer">
    <div className="container footer-inner">
      <a className="brand" href="#home" aria-label="Basket Cafe home"><img className="brand-mark" src="assets/basket-mark.png" alt="" /><span className="brand-name"><strong>Basket</strong><small>Cafe</small></span></a>
      <p>© {new Date().getFullYear()} Basket Cafe · Injibara</p>
      <a className="back-top" href="#contact">Contact us</a>
      <a className="back-top" href="#home">Back to top ↑</a>
    </div>
  </footer>);}


