# E-commerce API

A RESTful API for e-commerce platform built with Node.js, Express, and MySQL.

## Project Structure
```
├── config/
│   └── db.js                 # Database configuration
├── controllers/
│   ├── auth.Controller.js    # Authentication logic
│   ├── seller.Controller.js  # Seller operations
│   └── user.Controller.js    # User operations
├── middlewares/
│   ├── auth.js              # JWT authentication middleware
│   └── validate.js          # Request validation middleware
├── models/
│   ├── brand.Model.js       # Brand model definition
│   ├── cartItem.Model.js    # Cart item model
│   ├── coupon.Model.js      # Coupon model
│   ├── index.js             # Model associations
│   ├── order.Model.js       # Order model
│   ├── orderItem.Model.js   # Order item model
│   ├── product.Model.js     # Product model
│   ├── seller.Model.js      # Seller model
│   └── user.Model.js        # User model
├── routes/
│   ├── auth.Route.js        # Authentication routes
│   ├── seller.Route.js      # Seller routes
│   └── user.Route.js        # User routes
├── validations/
│   ├── auth.validation.js   # Auth request schemas
│   ├── seller.validate.js   # Seller request schemas
│   └── user.validation.js   # User request schemas
├── .env                     # Environment variables
├── index.js                 # App entry point
└── package.json            
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-folder>
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a .env file in the root directory:
```env
PORT=3000
JWT_SECRET=your_jwt_secret
DB_HOST=localhost
DB_PORT=3306
DB_NAME=ecommerce
DB_USER=your_db_user
DB_PASS=your_db_password
DB_DIALECT=mysql
```

4. Create MySQL database:
```sql
CREATE DATABASE ecommerce;
```

5. Start the server:
```bash
npm start
```

## API Examples

### Authentication

**Register User**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secure123"
}
```

**Login**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "secure123"
}
```

### Seller Operations

**Create Product**
```bash
POST /api/seller/products
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "iPhone 13",
  "description": "Latest iPhone model",
  "price": 999.99,
  "stock": 50,
  "brandId": 1
}
```

**Create Coupon**
```bash
POST /api/seller/coupons
Authorization: Bearer <token>
Content-Type: application/json

{
  "code": "SAVE20",
  "discountType": "percentage",
  "discountValue": 20,
  "validFrom": "2025-01-01",
  "validTo": "2025-12-31"
}
```

### User Operations

**Add to Cart**
```bash
POST /api/user/cart
Authorization: Bearer <token>
Content-Type: application/json

{
  "productId": 1,
  "quantity": 2
}
```

**Place Order**
```bash
POST /api/user/orders
Authorization: Bearer <token>
Content-Type: application/json

{
  "couponCode": "SAVE20",
  "useWallet": false
}
```

## API Response Examples

**Successful Login**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Product List**
```json
{
  "products": [
    {
      "id": 1,
      "title": "iPhone 13",
      "price": 999.99,
      "stock": 50,
      "brand": {
        "name": "Apple"
      }
    }
  ]
}
```

## Error Handling

The API uses conventional HTTP response codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Server Error

Error response format:
```json
{
  "message": "Error description"
}
```

## Environment Support
- Node.js >= 18
- MySQL >= 8.0

## Development

To run in development mode with auto-reload:
```bash
npm install nodemon -g
nodemon index.js
```