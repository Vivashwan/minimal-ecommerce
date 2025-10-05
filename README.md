# Minimal E-Commerce

A minimal e-commerce web application that lists products and manages a shopping cart. Built with **React** for the frontend and **Express.js** for the backend.

---

## Features

### Backend
- `/api/products`: Returns a hardcoded JSON list of products (id, name, price, imageUrl).  
- `/api/checkout`: Accepts a list of product IDs and quantities, logs the order, and returns a success message.  
- Simple Express server with **CORS** enabled.  

### Frontend
- Fetches products from the backend and displays them in a responsive grid.  
- “**Add to Cart**” button for each product.  
- Cart modal showing product image, name, quantity, price, and subtotal.  
- Quantity editing inside the cart (+ / −).  
- Cart persisted in **localStorage** to survive page refresh.  
- Checkout button sends cart data to the backend.  

---

## Setup Instructions

### Prerequisites
- Node.js v16+  
- npm or yarn  

### Backend
1. Navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
npm install
```

3. Start the backend server:

```bash
node index.js
```
Backend runs on:  `http://localhost:5000`

### Frontend
1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the frontend development server:

```bash
npm start
```

Opens in browser at `http://localhost:3000`

### Running Tests
Backend tests use Jest and Supertest.

```bash
cd backend
npm install --save-dev jest supertest
npm test
```

### Assumptions & Design Choices

- No database; products are hardcoded.
- Cart is stored in localStorage for persistence.
- Checkout only logs orders; no real payment integration.
- Minimal UI using inline styles.
- Cart modal closes automatically after checkout.

### Screenshots

(*Dashboard*)
<img width="1891" height="898" alt="image" src="https://github.com/user-attachments/assets/8d0c980c-3dc3-4893-bc8c-8fb0d8938ff9" />

(*Cart*)
<img width="778" height="616" alt="image" src="https://github.com/user-attachments/assets/70726b5d-bf4a-4f9f-afc9-0ec889bb9286" />
