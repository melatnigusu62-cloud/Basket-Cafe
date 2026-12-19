import React from 'react';
import './story.css';

const values = [
  ['01', 'Coffee', 'A moment to slow down over a cup.'],
  ['02', 'Focus', 'A welcoming place for a quiet pause.'],
  ['03', 'Game', 'A nod to the playful spirit behind our name.'],
  ['04', 'Repeat', 'Come back for more good company.']
];

export default function Story() {
  return <section className="identity-story" id="story" aria-labelledby="identity-title">
    <div className="container">
      <div className="story-overline"><span/> Our story <span/></div>
      <div className="identity-grid">
        <div className="identity-copy">
          <p className="story-kicker">Basket Cafe · Injibara</p>
          <h2 id="identity-title"><em>ሸጋ ማረፊያ ቤታችን</em></h2>
          <p>Basket Cafe is a modern café in Injibara, inspired by coffee, community, and the energy of the game.</p>
          <p>Our motto says it best. Every customer is a V.I.P. Whether you’re here for a quick cup or a longer conversation, there’s a place for you at Basket.</p>
          <a className="story-link" href="#menu">Explore our menu <svg className="icon"><use href="#arrow"/></svg></a>
        </div>
        <div className="identity-art">
          <div className="identity-photo"><img src="/assets/cafe-room.jpg" alt="Café atmosphere inspiration" loading="lazy"/></div>
          <div className="identity-seal"><img src="/assets/basket-mark.png" alt="Basket Cafe emblem"/></div>
          <span className="identity-caption">Café atmosphere inspiration</span>
        </div>
      </div>
      <div className="story-mantra">
        <p>Our motto</p>
        <div className="mantra-grid">{values.map(([number, word, description]) =>
          <div className="mantra-item" key={number}><span>{number}</span><h3>{word}.</h3><p>{description}</p></div>
        )}</div>
      </div>
    </div>
  </section>;
}



