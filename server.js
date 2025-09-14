// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Env variables (from .env OR Render → Environment Variables)
const APP_ID = process.env.CF_APP_ID;
const SECRET_KEY = process.env.CF_SECRET;

// Root route (for testing)
app.get("/", (req, res) => {
  res.send("✅ SPPU Event Backend is running");
});

// Create order API
app.post("/create-order", async (req, res) => {
  try {
    const { name, email, phone, year, college, branch, entryFee } = req.body;

    if (!name || !email || !phone || !entryFee) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const orderId = "order_" + Date.now();

    const payload = {
      order_id: orderId,
      order_amount: entryFee, // e.g. 149
      order_currency: "INR",
      customer_details: {
        customer_id: phone,
        customer_email: email,
        customer_phone: phone,
        customer_name: name,
        year: year,
        college: college,
        branch: branch,
        },

      order_meta: {
        return_url: "https://your-frontend-site.com/success", // optional
      },
    };

    // Call Cashfree API
    const cfResponse = await fetch("https://sandbox.cashfree.com/pg/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": APP_ID,
        "x-client-secret": SECRET_KEY,
      },
      body: JSON.stringify(payload),
    });

    if (!cfResponse.ok) {
      const text = await cfResponse.text();
      console.error("Cashfree error response:", text);
      throw new Error("Cashfree API error");
    }

    const cfResult = await cfResponse.json();

    // ✅ Always check if payment link exists
    if (!cfResult.payment_link) {
      console.error("Unexpected Cashfree response:", cfResult);
      return res.status(500).json({ error: "No payment link returned" });
    }

    // Send payment link to frontend
    res.json({ paymentLink: cfResult.payment_link });

  } catch (err) {
    console.error("❌ Error in /create-order:", err.message);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Backend running on port ${PORT}`));
