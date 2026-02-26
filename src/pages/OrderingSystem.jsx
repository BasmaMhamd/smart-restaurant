import React, { useState } from 'react';
import '../styles/OrderingSystem.css';
import { FaUserCircle } from 'react-icons/fa';

const FOOD_ITEMS = [
  { id: 1, name: 'Pepperoni Pizza', price: 12.99, type: 'Pizza', image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300' },
  { id: 2, name: 'BBQ Burger', price: 10.99, type: 'Grills', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300' },
  { id: 3, name: 'Grilled Chicken', price: 14.99, type: 'Grills', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=300' },
  { id: 4, name: 'Chocolate Cake', price: 5.99, type: 'Desserts', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300' },
  { id: 5, name: 'French Fries', price: 3.99, type: 'Sides', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300' },
];

const OrderingSystem = () => {
  const [basket, setBasket] = useState([]);
  const [selectedTab, setSelectedTab] = useState('Pizza');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); // تم نقلها للداخل هنا
  const [userData, setUserData] = useState({ name: '', address: '', phone: '' });
  const [submittedName, setSubmittedName] = useState(''); // حالة لحفظ الاسم عشان يظهر في رسالة النجاح

  const handleAddToBasket = (dish) => {
    setBasket((current) => {
      const isExist = current.find((i) => i.id === dish.id);
      if (isExist) return current.map((i) => i.id === dish.id ? { ...i, count: i.count + 1 } : i);
      return [...current, { ...dish, count: 1 }];
    });
  };

  const changeCount = (id, delta) => {
    setBasket((current) => 
      current.map((i) => (i.id === id ? { ...i, count: Math.max(0, i.count + delta) } : i))
      .filter((i) => i.count > 0)
    );
  };

  const grandTotal = basket.reduce((acc, i) => acc + i.price * i.count, 0);

  const handleFinalSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(userData.name); // نحفظ الاسم قبل ما نمسحه
    setIsModalOpen(false); 
    setShowSuccess(true); 
    
    // تصفير السلة لكن بنسيب الـ userData عشان الانميشن يخلص أو نصفرها فوراً
    setBasket([]);
    setUserData({ name: '', address: '', phone: '' });
  };

  const filteredItems = FOOD_ITEMS.filter(f => 
    f.type === selectedTab && 
    f.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="main-layout">
      <aside className="side-navigation">
        <div className="brand-box">Taste <span>&</span> Thyme</div>
        <div className="menu-categories">
          {['Pizza', 'Grills', 'Drinks', 'Desserts', 'Sides'].map(cat => (
            <button 
              key={cat} 
              className={`cat-link ${selectedTab === cat ? 'active' : ''}`}
              onClick={() => setSelectedTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </aside>

      <div className="right-side-container">
        <nav className="top-navbar">
          <div className="nav-search">
            <input 
              type="text" 
              placeholder="Search food..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="nav-title">Smart Restaurant Ordering System</div>
          <div className="user-profile">Welcome, Guest <FaUserCircle className="profile-icon" /></div>
        </nav>

        <div className="content-body">
          <main className="items-display">
            <div className="section-header"><h3>{selectedTab} Menu</h3></div>
            <div className="items-grid">
              {filteredItems.map(food => (
                <div key={food.id} className="food-item-card">
                  <img src={food.image} alt={food.name} />
                  <div className="food-item-info">
                    <h4>{food.name}</h4>
                    <div className="price-action">
                      <span className="price">${food.price}</span>
                      <button onClick={() => handleAddToBasket(food)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </main>

          <section className="checkout-panel">
            <div className="cart-header">Your Order</div>
            <div className="cart-items-list">
              {basket.length === 0 ? <p className="empty-msg">Your basket is empty</p> : 
                basket.map(item => (
                  <div key={item.id} className="cart-item-row">
                    <div className="item-meta">
                      <span className="item-name">{item.name}</span>
                      <span className="item-price">${(item.price * item.count).toFixed(2)}</span>
                    </div>
                    <div className="item-controls">
                      <button onClick={() => changeCount(item.id, -1)}>-</button>
                      <span>{item.count}</span>
                      <button onClick={() => changeCount(item.id, 1)}>+</button>
                    </div>
                  </div>
                ))
              }
            </div>
            <div className="cart-summary">
              <div className="total-line">
                <span>Total:</span>
                <strong>${grandTotal.toFixed(2)}</strong>
              </div>
              <button 
                className="btn-confirm-order" 
                disabled={basket.length === 0}
                onClick={() => setIsModalOpen(true)}
              >
                Checkout
              </button>
            </div>
          </section>
        </div>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-container">
            <div className="modal-header">
              <h3>Customer Information</h3>
              <button className="close-btn" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            <form onSubmit={handleFinalSubmit} className="customer-details-form">
              <div className="input-group">
                <label>Full Name</label>
                <input 
                  type="text" required 
                  value={userData.name}
                  onChange={(e) => setUserData({...userData, name: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label>Delivery Address</label>
                <input 
                  type="text" required 
                  value={userData.address}
                  onChange={(e) => setUserData({...userData, address: e.target.value})}
                />
              </div>
              <div className="input-group">
                <label>Phone Number</label>
                <input 
                  type="tel" required 
                  value={userData.phone}
                  onChange={(e) => setUserData({...userData, phone: e.target.value})}
                />
              </div>
              <button type="submit" className="submit-order-btn">Confirm Order</button>
            </form>
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="modal-overlay">
          <div className="success-card">
            <div className="success-icon">✓</div>
            <h2>Order Confirmed!</h2>
            <p>Thank you <strong>{submittedName}</strong>,</p>
            <p>Your order has been received successfully.</p>
            <div className="order-details">
              <span>Status:</span>
              <span className="total-price" style={{color: '#27ae60'}}>Preparing...</span>
            </div>
            <button className="done-btn" onClick={() => setShowSuccess(false)}>Back to Menu</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderingSystem;