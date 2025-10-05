import { useEffect, useState } from 'react';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch (err) {
      console.error('Failed to load cart from localStorage:', err);
    }
  }, []);

  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem('cart', JSON.stringify(cart));
    } else {
      localStorage.removeItem('cart');
    }
  }, [cart]);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev =>
      prev
        .map(item => item.id === id ? { ...item, quantity: item.quantity + delta } : item)
        .filter(item => item.quantity > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const checkout = async () => {
    if (cart.length === 0) {
      alert('Cart is empty!');
      return;
    }

    const payload = cart.map(item => ({ id: item.id, quantity: item.quantity }));

    try {
      const res = await fetch('http://localhost:5000/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: payload }),
      });
      const data = await res.json();
      alert(data.message);
      setCart([]);       
      localStorage.removeItem('cart');
      setIsCartOpen(false);
    } catch (err) {
      console.error('Checkout failed:', err);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>🛍 Minimal E-Commerce</h1>
        <button
          onClick={() => setIsCartOpen(true)}
          style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
        >
          🛒 Cart
          {totalItems > 0 && (
            <span style={{
              position: 'absolute', top: '-8px', right: '-10px',
              background: 'red', color: '#fff', borderRadius: '50%',
              padding: '2px 6px', fontSize: '0.8rem'
            }}>
              {totalItems}
            </span>
          )}
        </button>
      </div>

      {/* Product Grid */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '20px', marginTop: '20px'
      }}>
        {products.map(product => (
          <div key={product.id} style={{ border: '1px solid #ccc', borderRadius: '8px', padding: '10px', textAlign: 'center' }}>
            <img src={product.imageUrl} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button
              onClick={() => addToCart(product)}
              style={{ backgroundColor: '#000', color: '#fff', padding: '8px 12px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart Modal */}
      {isCartOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex',
          justifyContent: 'center', alignItems: 'center', zIndex: 1000
        }}>
          <div style={{
            backgroundColor: '#fff',
            color: '#111',
            borderRadius: '12px',
            width: '450px',
            maxHeight: '80vh',
            overflowY: 'auto',
            padding: '25px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
            position: 'relative',
            fontFamily: 'Arial, sans-serif'
          }}>
            {/* Close button */}
            <button
              onClick={() => setIsCartOpen(false)}
              style={{
                position: 'absolute', top: '15px', right: '15px',
                background: '#ff4d4f', border: 'none', color: '#fff',
                fontSize: '16px', fontWeight: 'bold', borderRadius: '50%',
                width: '32px', height: '32px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: '1'
              }}
            >
              ×
            </button>

            <h2 style={{ marginBottom: '20px', color: '#222', paddingRight: '40px' }}>🛒 Your Cart</h2>

            {cart.length === 0 ? (
              <p style={{ color: '#555' }}>Your cart is empty.</p>
            ) : (
              <>
                {cart.map(item => (
                  <div key={item.id} style={{
                    display: 'flex', alignItems: 'center', marginBottom: '15px',
                    borderBottom: '1px solid #ddd', paddingBottom: '12px', gap: '10px'
                  }}>
                    <img src={item.imageUrl} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '6px' }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', color: '#222' }}>{item.name}</div>
                      <div style={{ color: '#555' }}>₹{item.price}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        style={{
                          width: '28px', height: '28px', borderRadius: '4px', border: '1px solid #999',
                          cursor: 'pointer', fontWeight: 'bold', background: '#f5f5f5', color: '#333',
                          fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: '1'
                        }}
                      >
                        −
                      </button>
                      <span style={{ minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        style={{
                          width: '28px', height: '28px', borderRadius: '4px', border: '1px solid #999',
                          cursor: 'pointer', fontWeight: 'bold', background: '#f5f5f5', color: '#333',
                          fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: '1'
                        }}
                      >
                        +
                      </button>
                      <div style={{ minWidth: '60px', textAlign: 'right', fontWeight: '500', color: '#222' }}>₹{item.price * item.quantity}</div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        style={{
                          background: '#fff', color: '#ff4d4f', border: '1px solid #ff4d4f',
                          cursor: 'pointer', fontSize: '18px', width: '28px', height: '28px',
                          borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          lineHeight: '1', fontWeight: 'bold'
                        }}
                      >
                        ×
                      </button>
                    </div>
                  </div>
                ))}

                <hr style={{ borderColor: '#ddd', margin: '15px 0' }} />
                <h3 style={{ textAlign: 'right', color: '#111' }}>Total: ₹{totalPrice}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    style={{
                      padding: '10px 20px', border: '1px solid #333', borderRadius: '6px',
                      background: '#fff', cursor: 'pointer', color: '#333', fontWeight: '500'
                    }}
                  >
                    Close
                  </button>
                  <button
                    onClick={checkout}
                    style={{
                      padding: '10px 20px', background: '#000', color: '#fff',
                      border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500'
                    }}
                  >
                    Checkout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
