import React, { Component } from 'react';

export default class About extends Component {
  constructor(props) {
    super(props);
    this.state = {
      likes: 0
    };

    this.handleLike = this.handleLike.bind(this);
  }

  componentDidMount() {
    console.log("Компонент О Магазине успешно смонтирован!");
  }

  handleLike() {
    this.setState(prevState => ({
      likes: prevState.likes + 1
    }));
  }

  render() {
    return (
      <div style={{ 
        maxWidth: '600px', 
        margin: '40px auto', 
        padding: '20px', 
        textAlign: 'center', 
        background: 'white', 
        border: '1px solid #ffe0e9', 
        borderRadius: '12px', 
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)' 
      }}>
        <h2 style={{ color: '#e0218a' }}>О нашем магазине</h2>
        
        <p style={{ color: '#666', lineHeight: '1.6' }}>
          Добро пожаловать в Barbie Store! Мы предоставляем самый эксклюзивный выбор 
          коллекционных кукол 2026 года и игровых наборов Dreamhouse.
        </p>

        <div style={{ marginTop: '20px', borderTop: '1px solid #f5f5f5', paddingTop: '15px' }}>
          <p style={{ fontSize: '14px', color: '#888' }}>Вам нравится наш проект?</p>
          <button 
            onClick={this.handleLike}
            style={{
              background: '#e0218a',
              color: 'white',
              border: 'none',
              padding: '8px 20px',
              borderRadius: '20px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: '0.3s'
            }}
          >
          Поставить лайк: {this.state.likes}
          </button>
        </div>
      </div>
    );
  }
}