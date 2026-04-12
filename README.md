# 🎟️ SPPU Event Backend

A lightweight Node.js microservice for handling event registrations and payment processing for SPPU student events.

---

## ✨ Features

- **Payment Gateway Integration** - Cashfree API for secure transaction handling
- **Server-side Validation** - Input validation for registration payloads
- **Environment Security** - API keys isolated via dotenv
- **CORS Protection** - Configured to allow only authorized frontend origins
- **Lightweight** - Single-file Express.js server for fast deployment

---

## 🛠️ Tech Stack

- **Node.js** (v18+) - Runtime environment with native fetch support
- **Express.js** - REST API framework
- **Cashfree API** - Payment gateway integration
- **dotenv** - Environment variable management
- **CORS** - Cross-origin security

---

## 📦 Installation

### Prerequisites
- Node.js 18+
- Cashfree sandbox account

### Steps

1. **Clone the repository**
```bash
   git clone https://github.com/VishalGhuge111/sppu-event-backend.git
   cd sppu-event-backend
```

2. **Install dependencies**
```bash
   npm install
```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
```env
   PORT=3000
   CF_APP_ID=your_cashfree_app_id
   CF_SECRET=your_cashfree_secret_key
```

4. **Run the server**
```bash
   node server.js
```

   Server runs at: `http://localhost:3000`

---

## 🔌 API Endpoints

### Health Check
```http
GET /
```

**Response:**
```json
"✅ SPPU Event Backend is running"
```

---

### Create Payment Order
```http
POST /create-order
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "9876543210",
  "entryFee": 149
}
```

**Response (Success):**
```json
{
  "paymentLink": "https://sandbox.cashfree.com/pg/view/order_1234567890"
}
```

**Response (Error):**
```json
{
  "error": "Missing required fields"
}
```

---

## 🔐 Security

### Implemented
- ✅ Environment variable isolation (dotenv)
- ✅ CORS protection
- ✅ Server-side payload validation
- ✅ Cashfree API key headers (`x-client-id`, `x-client-secret`)
- ✅ Error handling without exposing internals

### Production Recommendations
- Use production Cashfree credentials (not sandbox)
- Implement rate limiting
- Add request logging
- Use HTTPS only
- Validate payment webhooks from Cashfree

---

## 🚀 Deployment

### Render Deployment

1. **Push to GitHub**
```bash
   git add .
   git commit -m "Deploy backend"
   git push origin main
```

2. **Create Web Service on Render**
   - Connect GitHub repository
   - Set Start Command: `node server.js`
   - Add environment variables:
     - `CF_APP_ID`
     - `CF_SECRET`
     - `PORT` (optional, defaults to 3000)

3. **Deploy**
   - Render builds and deploys automatically
   - Access via provided URL

---

## 📁 Project Structure
sppu-event-backend/
├── server.js          # Main Express server
├── .env               # Environment variables (git ignored)
├── .gitignore         # Git ignore rules
├── package.json       # Dependencies
└── README.md          # This file

---

## 🧪 Testing

### Using cURL
```bash
curl -X POST http://localhost:3000/create-order \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "9876543210",
    "entryFee": 149
  }'
```

### Using Postman
1. Set method to `POST`
2. URL: `http://localhost:3000/create-order`
3. Body (JSON):
```json
   {
     "name": "Test User",
     "email": "test@example.com",
     "phone": "9876543210",
     "entryFee": 149
   }
```

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/YourFeature`)
3. Commit changes (`git commit -m 'Add YourFeature'`)
4. Push to branch (`git push origin feature/YourFeature`)
5. Open Pull Request

---

## 📄 License

MIT License

---

## 👤 Author

**Vishal Ghuge**  
[GitHub](https://github.com/VishalGhuge111)

---

<p align="center">Built for SPPU student events</p>
