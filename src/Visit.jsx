import SocialLinks from './SocialLinks';
import React from 'react';
import './visit.css';

export default function Visit() {
  return <section className="visit-feature" id="visit" aria-labelledby="visit-heading">
    <div className="container visit-layout">
      <div className="visit-copy">
        <p className="visit-kicker"><span/> Visit us</p>
        <h2 id="visit-heading">Find Basket Cafe<br/><em>in Injibara.</em></h2>
        <p>Stop by for coffee, food, and a welcoming café experience. We look forward to seeing you.</p>
        <a className="visit-directions" href="https://www.google.com/maps/search/?api=1&query=Basket+Cafe+Injibara+Ethiopia" target="_blank" rel="noopener noreferrer">
          Get directions <svg className="icon"><use href="#arrow"/></svg>
        </a>
      </div>
      <div className="visit-card">
        <div className="visit-card-top">
          <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#pin"/></svg>
          <span>Our location</span>
        </div>
        <h3>Basket Cafe</h3>
        <p>Injibara, Ethiopia</p>
        <div className="visit-card-line"/>
        <a href="https://www.google.com/maps/search/?api=1&query=Basket+Cafe+Injibara+Ethiopia" target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a>
      </div>
    </div>
    <SocialLinks />
  </section>;
}


