import React from 'react';
import './social.css';

const socials = [
  {name:'TikTok', href:'https://www.tiktok.com/@basket_cafe', icon:<path d="M14 2h3c.3 3 2 4.7 5 5v3a9 9 0 0 1-5-1.5V17a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 2.8 2.8Z"/>},
  {name:'Instagram', href:'https://www.instagram.com/basket__cafe/', icon:<g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></g>},
  {name:'Telegram', href:'https://t.me/basket_cafe', icon:<path d="m2 11 19-8c1-.4 1.7.3 1.4 1.6l-3.2 15c-.2 1.1-1 1.4-2 .8l-5-3.7-2.4 2.4c-.3.3-.5.6-1.1.6l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.3L6.4 13.3 2.1 12c-.9-.3-.9-.8-.1-1Z"/>}
];

export default function SocialLinks(){
  return <div className="container visit-contacts" id="contact">
    <h3>Follow Basket Cafe</h3>
    <p>Find us on social media.</p>
    <div className="social-links">{socials.map(s =>
      <a key={s.name} className={'social-link social-' + s.name.toLowerCase()} href={s.href}
        target="_blank" rel="noopener noreferrer" aria-label={'Basket Cafe on ' + s.name}>
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{s.icon}</svg>
        <span>{s.name}</span>
      </a>
    )}</div>
  </div>;
}





