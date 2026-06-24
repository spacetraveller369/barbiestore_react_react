import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../store/cartSlice';

export default function Cart() {
  const { items, totalPrice } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (items.length === 0) {
      alert('Ваша корзина пуста!');
      return;
    }

    const orderData = {
      customer_name: customerName,
      phone: phone,
      address: address,
      total_price: totalPrice,
      products: items.map(item => ({ product_id: item.id, quantity: item.quantity }))
    };

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();

      if (response.ok) {
        alert(`✨ Успех! Заказ №${result.orderId} оформлен. Спасибо за покупку!`);
        dispatch(clearCart()); 
        setCustomerName('');
        setPhone('');
        setAddress('');
      } else {
        alert('Ошибка при оформлении: ' + result.error);
      }
    } catch (error) {
      console.error(error);
      alert('Не удалось связаться с сервером.');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: items.length ? '1fr 1fr' : '1fr', gap: '40px' }}>
      <div>
        <h2>Ваша корзина</h2>
        {items.length === 0 ? (
          <p>В корзине пока ничего нет</p>
        ) : (
          items.map((item) => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', borderBottom: '1px solid #ff69b4', marginBottom: '10px' }}>
              <div>
                <strong>{item.name}</strong> (x{item.quantity})
              </div>
              <div>{item.price * item.quantity} грн.</div>
            </div>
          ))
        )}
        {items.length > 0 && <h3 style={{ textAlign: 'right', color: '#e0115f' }}>Итого: {totalPrice} грн.</h3>}
      </div>

      {items.length > 0 && (
        <div style={{ background: '#fff0f5', padding: '25px', borderRadius: '15px', border: '1px solid #ff69b4' }}>
          <h2>Оформление заказа</h2>
          <form onSubmit={handleCheckout}>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Ваше имя</label>
              <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Телефон</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }} />
            </div>
            <div style={{ marginBottom: '15px' }}>
              <label style={{ display: 'block', marginBottom: '5px' }}>Адрес доставки</label>
              <textarea value={address} onChange={(e) => setAddress(e.target.value)} required style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc', height: '80px' }} />
            </div>
            <button type="submit" style={{ width: '100%', padding: '12px', background: '#e0115f', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>
              Подтвердить заказ
            </button>
          </form>
        </div>
      )}
    </div>
  );
}