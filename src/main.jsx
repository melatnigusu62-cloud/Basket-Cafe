import { CartProvider } from './Cart';
import Menu from './Menu';
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Icons, Footer } from './Sections';
import Visit from './Visit';
import Story from './Story';
import Hero from './HomeHero';

import './fonts.css';
import './styles.css';
import './home.css';

function Icon({ name }) {
  return <svg className="icon" aria-hidden="true"><use href={`#${name}`} /></svg>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    const onHash = () => {
      setActive(window.location.hash.slice(1) || 'home');
      setOpen(false);
    };
    const onKey = event => { if (event.key === 'Escape') setOpen(false); };
    onHash();
    window.addEventListener('hashchange', onHash);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('hashchange', onHash);
      window.removeEventListener('keydown', onKey);
    };
  }, []);
  return <header className="site-header">
    <div className="header-inner">
      <a className="brand" href="#home" aria-label="Basket Cafe home">
        <img className="brand-mark" src="/assets/basket-mark.png" alt="" />
        <span className="brand-name"><strong>Basket</strong><small>Cafe</small></span>
      </a>
      <button className="nav-toggle" type="button" aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>
        <Icon name={open ? 'close' : 'menu-icon'} />
      </button>
      <nav id="navigation" className={`navigation ${open ? 'open' : ''}`} aria-label="Main navigation">
        {[['home','Home'], ['menu','Menu'], ['story','Our story'], ['visit','Visit us']].map(([id, label]) =>
          <a key={id} href={`#${id}`} className={`nav-link ${active === id ? 'active' : ''}`}
            aria-current={active === id ? 'location' : undefined} onClick={() => {setActive(id); setOpen(false);}}>{label}</a>)}
      </nav>
      <a className="header-cta" href="#menu">Explore menu <Icon name="arrow" /></a>
    </div>
  </header>;
}

function App() {
  return <><Icons /><a className="skip-link" href="#main">Skip to content</a>
    <Header /><main id="main"><Hero /><Menu /><Story /><Visit /></main><Footer /></>;
}

createRoot(document.getElementById('root')).render(<CartProvider><App /></CartProvider>);





