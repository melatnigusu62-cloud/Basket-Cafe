import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import './cart.css';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);
const money = amount => `${amount.toFixed(2)} ETB`;

export function CartProvider({children}) {
  const [cart, setCart] = useState([]);
  const [type, setType] = useState('dine-in');
  const [tableNumber, setTable] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const dialog = useRef(null);
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + Math.round(Number(item.price) * 100) * item.quantity, 0) / 100;
  function change(id, delta) {
    setCart(previous => previous.map(item => item.id === id ? {...item, quantity: Math.min(20, item.quantity + delta)} : item)
      .filter(item => item.quantity > 0));
  }
  function add(item) {
    setMessage('');
    setCart(previous => previous.some(entry => entry.id === item.id)
      ? previous.map(entry => entry.id === item.id ? {...entry, quantity:Math.min(20, entry.quantity + 1)} : entry)
      : [...previous, {...item, quantity:1}]);
  }
  async function submit(event) {
    event.preventDefault();
    setBusy(true); setMessage('');
    try {
      const response = await fetch('/api/orders', {method:'POST', headers:{'Content-Type':'application/json'},
        body:JSON.stringify({type, tableNumber, name, phone, items:cart.map(({id,quantity}) => ({id,quantity}))})});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Order failed.');
      setCart([]); setTable(''); setName(''); setPhone('');
      setMessage(`Order #${result.id} received. Total ${result.total} ETB. Please pay at the café.`);
    } catch (error) {
      setMessage(error.message || 'Could not place your order. Please try again.');
    } finally { setBusy(false); }
  }
  return <CartContext.Provider value={{add}}>
    {children}
    <button className="cart-launch" onClick={() => {setMessage(''); dialog.current.showModal();}}>Your order · {count}</button>
    <dialog ref={dialog} className="cart-dialog" aria-labelledby="cart-heading">
      <div className="dialog-inner">
        <button className="dialog-close" aria-label="Close order" onClick={() => dialog.current.close()}>✕</button>
        <h2 id="cart-heading">Your order</h2>
        {message && <p className="cart-message" role="status">{message}</p>}
        {cart.length === 0 ? <p>Your cart is empty.</p> : <>
          <div className="cart-lines">{cart.map(item => <div className="cart-line" key={item.id}>
            <div><strong>{item.name}</strong><small>{money(Number(item.price))} each</small></div>
            <div className="quantity">
              <button aria-label={`Remove one ${item.name}`} onClick={() => change(item.id,-1)}>−</button>
              <span>{item.quantity}</span>
              <button aria-label={`Add one ${item.name}`} onClick={() => change(item.id,1)}>+</button>
            </div>
          </div>)}</div>
          <p className="cart-total">Total <strong>{money(total)}</strong></p>
          <form onSubmit={submit} className="checkout-form">
            <label>Order type
              <select value={type} onChange={event => setType(event.target.value)}>
                <option value="dine-in">Dine-in</option><option value="takeaway">Takeaway</option>
              </select>
            </label>
            {type === 'dine-in' ? <label>Table number
              <input required maxLength="100" value={tableNumber} onChange={event => setTable(event.target.value)} />
            </label> : <>
              <label>Your name<input required maxLength="100" autoComplete="name" value={name} onChange={event => setName(event.target.value)} /></label>
              <label>Phone number<input required type="tel" maxLength="100" autoComplete="tel" value={phone} onChange={event => setPhone(event.target.value)} /></label>
            </>}
            <button className="button button-primary" disabled={busy}>{busy ? 'Placing order…' : 'Place order'}</button>
            <small>Pay at the café.</small>
          </form>
        </>}
      </div>
    </dialog>
  </CartContext.Provider>;
}

export function AddToCart({item}) {
  const {add} = useCart();
  const [added, setAdded] = useState(false);
  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [added]);
  return <button className="add-to-cart" disabled={item.price == null} onClick={() => {add(item); setAdded(true);}}>
    {added ? 'Added ✓' : 'Add to order'}
  </button>;
}
