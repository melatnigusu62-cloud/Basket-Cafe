import { AddToCart } from './Cart';
import React, { useEffect, useState } from 'react';
import './menu.css';

export default function Menu() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filter, setFilter] = useState('all');
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    fetch('/api/items', {signal:controller.signal})
      .then(response => { if (!response.ok) throw new Error(); return response.json(); })
      .then(data => {
        setItems(data);
        setCategories([...new Map(data.map(item => [item.category_id, item.label])).entries()]);
        setStatus('ready');
      })
      .catch(error => { if (error.name !== 'AbortError') setStatus('error'); });
    return () => controller.abort();
  }, [attempt]);
  const visible = items.filter(item => filter === 'all' || item.category_id === filter);
  return <section className="menu-section light-section" id="menu" aria-labelledby="menu-title">
    <div className="container">
      <div className="section-heading">
        <div><p className="eyebrow section-eyebrow"><span className="line"/> The menu</p>
          <h2 id="menu-title"><em>በ ሞቴ ምን ልታዘዝ?</em></h2></div>
        <p className="section-intro">Explore our meals, coffee and refreshing drinks.</p>
      </div>
      {status === 'loading' && <p role="status">Loading menu…</p>}
      {status === 'error' && <p role="alert">Menu unavailable. <button className="filter" onClick={() => setAttempt(attempt + 1)}>Try again</button></p>}
      {status === 'ready' && <>
        <div className="category-tabs" role="group" aria-label="Menu categories">
          {[['all','All items'], ...categories].map(([id,label]) =>
            <button key={id} className={`filter ${filter === id ? 'active' : ''}`}
              aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
        </div>
        <div className="food-grid">
          {visible.map(item => <article className="food-card" key={item.id}>
            <img src={item.image || '/assets/coffee.jpg'} alt={item.name} loading="lazy"/>
            <div className="food-body">
              <p className="card-label">{item.label}</p>
              <div className="food-title"><h3>{item.name}</h3><strong>{item.price == null ? 'Ask for price' : `${Number(item.price).toFixed(2)} ETB`}</strong></div>
              {item.description && <p className="food-description">{item.description}</p>}
              {item.ingredients && <p className="food-info"><b>Ingredients</b> {item.ingredients}</p>}
              <div className="food-tags">
                {item.spice_level && <span>Spice · {item.spice_level}</span>}
                {item.color && <span>Color · {item.color}</span>}
              </div><AddToCart item={item}/>
            </div>
          </article>)}
        </div>
        {!visible.length && <p>No items available.</p>}
      </>}
      <p className="menu-note">Sample menu and prices. Please confirm availability and ingredients with the café.</p>
    </div>
  </section>;
}


