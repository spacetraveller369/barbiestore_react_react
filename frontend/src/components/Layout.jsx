import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Layout() {
  const { items, totalPrice } = useSelector((state) => state.cart);
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-wrapper">
      <header style={{ background: 'linear-gradient(135deg, #ff69b4, #e0115f)', color: 'white', padding: '20px', textAlign: 'center' }}>
        <h1>Barbie Store 💕</h1>
        <nav style={{ margin: '15px 0' }}>
          <Link to="/" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>Каталог</Link>
          <Link to="/cart" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>
            🛒 Корзина ({totalCount})
          </Link>
          <Link to="/about" style={{ color: 'white', margin: '0 15px', textDecoration: 'none', fontWeight: 'bold' }}>О нас</Link>
        </nav>
        <div style={{ background: 'rgba(255,255,255,0.2)', padding: '8px 15px', borderRadius: '5px', display: 'inline-block' }}>
          Итого в корзине: <strong>{totalPrice} грн.</strong>
        </div>
      </header>

      <main style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      
        <Outlet />
      </main>
    </div>
  );
}