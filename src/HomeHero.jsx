import React from 'react';

const features = [
  ['Delicious Food', 'M3 17h18M5 16a7 7 0 0 1 14 0M10 7h4M12 7v2'],
  ['Refreshing Drinks', 'M6 8h12l-2 13H8L6 8Zm-1 0h14M13 8l2-5h4'],
  ['A Cozy Atmosphere', 'M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-1a3 3 0 1 0 0-6M2 21v-2a6 6 0 0 1 12 0v2m2-8c4 0 6 3 6 7'],
  ['A Place for Everyone', 'm3 9 4-5h10l4 5-9 12L3 9Zm0 0h18M8 9l4 12 4-12M8 9l4-5 4 5']
];

export default function HomeHero() {
  return <>
    <section className="home-hero" id="home" aria-labelledby="home-title">
      <div className="home-visual" role="img" aria-label="Basket Cafe themed coffee and food setting" />
      <div className="home-overlay" />
      <div className="home-wrap">
        <div className="home-copy">
          <p className="home-kicker">Welcome to Basket Cafe</p>
          <h1 id="home-title"><em>አዲናስ</em></h1>
          <p className="vip-line">Every customer is a V.I.P.</p>
          <p className="home-description">Enjoy great food, refreshing drinks, and a warm atmosphere at Basket Cafe.</p>
          <div className="home-actions">
            <a className="button button-primary" href="#menu">Explore Menu <svg className="icon"><use href="#arrow"/></svg></a>
            <a className="button button-outline" href="#visit"><svg className="icon"><use href="#pin"/></svg> Plan Your Visit</a>
          </div>
        </div>
      </div>
    </section>
    <div className="home-features">
      <div className="feature-inner">{features.map(([label, shape]) =>
        <div className="feature" key={label}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={shape}/></svg><span>{label}</span></div>
      )}</div>
      <svg className="feature-wave" viewBox="0 0 1440 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7C145 -5 230 43 456 28S765 39 970 23 1270 -1 1440 8V15C1260 1 1150 25 970 27S645 42 456 32 150 5 0 21Z"/></svg>
    </div>
  </>;
}

