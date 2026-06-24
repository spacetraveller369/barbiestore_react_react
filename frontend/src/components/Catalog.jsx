import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';

export default function Catalog() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:3000/'); 
        if (!response.ok) throw new Error('Ошибка сервера');
        
        const data = await response.json();
        setProducts(data);
      } catch (error) {
        console.error('Ошибка fetch:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return <div style={{ textAlign: 'center', fontSize: '20px', color: '#ff69b4', padding: '50px' }}>Загружаем кукол...</div>;
  }

  return (
    <div>
      <h2 style={{ color: '#e0115f', marginBottom: '20px', borderBottom: '2px solid #ff69b4', paddingBottom: '10px' }}>
        Каталог кукол Barbie
      </h2>
      
      {products.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>Куклы загружаются из базы данных.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '25px' }}>
          {products.map((product) => (
            <div key={product.id} style={{ border: '1px solid #ff69b4', borderRadius: '15px', padding: '15px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#fff', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
              <div>
                <img 
                  src={product.image_url || 'https://via.placeholder.com/250x250?text=Barbie'} 
                  alt={product.name} 
                  style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '10px', marginBottom: '15px' }} 
                />
                <h3 style={{ margin: '0 0 10px 0', fontSize: '18px', color: '#333' }}>{product.name}</h3>
                <p style={{ fontSize: '14px', color: '#666', height: '60px', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.description}</p>
              </div>
              <div>
                <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#e0115f', marginBottom: '15px' }}>{product.price} руб.</div>
                <button 
                  onClick={() => dispatch(addItem(product))}
                  style={{ width: '100%', padding: '10px', background: '#ff69b4', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Добавить в корзину
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}