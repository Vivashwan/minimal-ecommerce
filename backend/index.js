const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const products = [
    { id: 1, name: 'T-Shirt', price: 499, imageUrl: 'https://via.placeholder.com/150?text=T-Shirt' },
    { id: 2, name: 'Jeans', price: 1299, imageUrl: 'https://via.placeholder.com/150?text=Jeans' },
    { id: 3, name: 'Sneakers', price: 2499, imageUrl: 'https://via.placeholder.com/150?text=Sneakers' },
    { id: 4, name: 'Jacket', price: 1999, imageUrl: 'https://via.placeholder.com/150?text=Jacket' },
    { id: 5, name: 'Cap', price: 299, imageUrl: 'https://via.placeholder.com/150?text=Cap' }
];

app.get('/api/products', (req, res) => res.json(products));

app.post('/api/checkout', (req, res) => {
    const order = req.body;
    console.log('Received order:', order);
    res.json({ success: true, message: 'Order received successfully!' });
});

module.exports = app;

if (require.main === module) {
    const PORT = 5000;
    app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`));
}
