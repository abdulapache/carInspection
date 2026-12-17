/**
 * SafePay Backend Integration (Node.js/Express)
 * 
 * This is a backend template for handling SafePay payments securely.
 * Deploy this to your backend/API endpoint.
 * 
 * Installation:
 * npm install express axios dotenv cors
 */

require('dotenv').config();
const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// SafePay Configuration (from environment variables)
const SAFEPAY_PUBLIC_KEY = process.env.SAFEPAY_PUBLIC_KEY;
const SAFEPAY_SECRET_KEY = process.env.SAFEPAY_SECRET_KEY;
const SAFEPAY_API_URL = 'https://api.safepay.dev/v1'; // Update with correct SafePay API URL

// Verify keys are loaded
if (!SAFEPAY_PUBLIC_KEY || !SAFEPAY_SECRET_KEY) {
  console.error('⚠️  Warning: SafePay keys not set in environment variables!');
  console.error('Set SAFEPAY_PUBLIC_KEY and SAFEPAY_SECRET_KEY in your .env file');
}

/**
 * Create Payment Endpoint
 * POST /api/payments/create
 */
app.post('/api/payments/create', async (req, res) => {
  try {
    const { amount, currency, description, metadata, return_url, cancel_url } = req.body;

    // Validate input
    if (!amount || !currency || !description) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Create payment request with SafePay API
    const paymentRequest = {
      amount: amount,
      currency: currency,
      description: description,
      metadata: metadata || {},
      return_url: return_url,
      cancel_url: cancel_url,
      payment_type: 'one_time'
    };

    // Make request to SafePay API
    const response = await axios.post(
      `${SAFEPAY_API_URL}/payments`,
      paymentRequest,
      {
        headers: {
          'Authorization': `Bearer ${SAFEPAY_SECRET_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    // Return payment response
    res.json({
      success: true,
      payment_id: response.data.id,
      checkout_url: response.data.checkout_url,
      amount: response.data.amount,
      currency: response.data.currency
    });

  } catch (error) {
    console.error('Payment creation error:', error.response?.data || error.message);
    res.status(500).json({
      error: 'Payment creation failed',
      details: error.message
    });
  }
});

/**
 * Webhook Endpoint for Payment Status Updates
 * POST /api/webhooks/safepay
 */
app.post('/api/webhooks/safepay', (req, res) => {
  try {
    const event = req.body;

    // Verify webhook signature (implement SafePay's signature verification)
    // See: https://docs.safepay.dev/webhooks

    console.log('SafePay Webhook Event:', event.type);

    // Handle different event types
    switch (event.type) {
      case 'payment.completed':
        handlePaymentCompleted(event.data);
        break;
      case 'payment.failed':
        handlePaymentFailed(event.data);
        break;
      case 'payment.pending':
        handlePaymentPending(event.data);
        break;
      default:
        console.log('Unknown event type:', event.type);
    }

    // Always return 200 to acknowledge webhook
    res.json({ success: true });

  } catch (error) {
    console.error('Webhook processing error:', error.message);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

/**
 * Handle Successful Payment
 */
function handlePaymentCompleted(data) {
  const { id, amount, currency, description, metadata } = data;

  console.log('✅ Payment Completed:');
  console.log(`   Payment ID: ${id}`);
  console.log(`   Amount: ${amount} ${currency}`);
  console.log(`   VIN: ${metadata?.vin}`);
  console.log(`   Plan: ${metadata?.plan}`);

  // TODO: Update your database
  // TODO: Send confirmation email
  // TODO: Create inspection order
  // TODO: Send WhatsApp notification

  // Example:
  // savePaymentToDatabase({
  //   payment_id: id,
  //   amount: amount,
  //   currency: currency,
  //   vin: metadata.vin,
  //   plan: metadata.plan,
  //   status: 'completed',
  //   timestamp: new Date()
  // });
}

/**
 * Handle Failed Payment
 */
function handlePaymentFailed(data) {
  const { id, amount, error_code, error_message } = data;

  console.log('❌ Payment Failed:');
  console.log(`   Payment ID: ${id}`);
  console.log(`   Error: ${error_message}`);

  // TODO: Log failed payment
  // TODO: Send email to customer
  // TODO: Retry logic if needed
}

/**
 * Handle Pending Payment
 */
function handlePaymentPending(data) {
  const { id, amount } = data;

  console.log('⏳ Payment Pending:');
  console.log(`   Payment ID: ${id}`);
  console.log(`   Amount: ${amount}`);

  // TODO: Update order status to pending
  // TODO: Set up timeout for confirmation
}

/**
 * Get Payment Status
 * GET /api/payments/:paymentId
 */
app.get('/api/payments/:paymentId', async (req, res) => {
  try {
    const { paymentId } = req.params;

    const response = await axios.get(
      `${SAFEPAY_API_URL}/payments/${paymentId}`,
      {
        headers: {
          'Authorization': `Bearer ${SAFEPAY_SECRET_KEY}`
        }
      }
    );

    res.json({
      success: true,
      payment: response.data
    });

  } catch (error) {
    console.error('Payment status error:', error.message);
    res.status(500).json({ error: 'Failed to retrieve payment status' });
  }
});

/**
 * Health Check
 */
app.get('/health', (req, res) => {
  res.json({ status: 'OK', safepay_configured: !!SAFEPAY_SECRET_KEY });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ SafePay backend server running on port ${PORT}`);
  console.log(`📍 Webhooks: POST /api/webhooks/safepay`);
  console.log(`💳 Create Payment: POST /api/payments/create`);
  console.log(`🔍 Check Status: GET /api/payments/:paymentId`);
});

module.exports = app;
