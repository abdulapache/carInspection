// ============================================
// AutoTrust Inspect - Simplified Order Flow
// ============================================

const WHATSAPP_NUMBER = '+923002573883'; // Danish's WhatsApp
const BANK_IBAN = 'PK94UNIL0109000420546865';
const BANK_OWNER = 'Danish Kaleem';
const BANK_NAME = 'UBL (United Bank Limited)';

let selectedPlan = {
    type: 'single',
    name: 'Single Car Inspection',
    amount: 500
};

// ============================================
// STEP 1: SELECT PLAN
// ============================================

function selectPlan(type, name, amount) {
    selectedPlan = {
        type: type,
        name: name,
        amount: amount
    };

    console.log('Plan selected:', selectedPlan);

    // Update QR code with new amount
    updateQRCode(amount);

    // Update displayed amount
    document.getElementById('selected-plan-title').textContent = `${name} - ${amount} PKR`;
    document.getElementById('amount-to-pay').textContent = `${amount} PKR`;

    // Show payment section and hide pricing
    document.getElementById('pricing').style.display = 'none';
    document.getElementById('payment-section').style.display = 'block';
    document.getElementById('step-payment').style.display = 'block';
    document.getElementById('step-vin').style.display = 'none';

    // Scroll to payment section
    setTimeout(() => {
        document.getElementById('payment-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// ============================================
// STEP 2: GENERATE QR CODE
// ============================================

function updateQRCode(amount) {
    const qrText = `IBAN: ${BANK_IBAN}\nBank: ${BANK_NAME}\nOwner: ${BANK_OWNER}\nAmount: ${amount} PKR`;
    const encodedText = encodeURIComponent(qrText);
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedText}`;
    
    document.getElementById('qr-code-image').src = qrUrl;
    console.log('QR Code updated for amount:', amount);
}

// Move to Step 3: VIN Input
function goToVINStep() {
    document.getElementById('step-payment').style.display = 'none';
    document.getElementById('step-vin').style.display = 'block';
    
    setTimeout(() => {
        document.getElementById('payment-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// ============================================
// STEP 3: SEND VIA WHATSAPP
// ============================================

function sendViaWhatsApp() {
    const vin = document.getElementById('vin-input').value.trim().toUpperCase();
    const phone = document.getElementById('phone-input').value.trim();

    // Validation
    if (!vin) {
        alert('❌ Please enter your VIN number');
        document.getElementById('vin-input').focus();
        return;
    }

    if (vin.length < 10) {
        alert('❌ VIN number should be at least 10 characters');
        return;
    }

    if (!phone) {
        alert('❌ Please enter your WhatsApp number');
        document.getElementById('phone-input').focus();
        return;
    }

    // Build WhatsApp message
    const message = `🚗 *AutoTrust Inspect Order*

📋 *Plan:* ${selectedPlan.name}
💰 *Amount:* ${selectedPlan.amount} PKR
🔍 *VIN:* ${vin}
📞 *WhatsApp:* ${phone}

✅ Payment proof attached/sent
📄 Requesting inspection report

Thank you!`;

    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    
    // Show confirmation
    alert(`✅ Opening WhatsApp...\n\nPlease attach your payment screenshot and send!`);
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    // Store order data in localStorage
    storeOrderData({
        plan: selectedPlan,
        vin: vin,
        phone: phone,
        timestamp: new Date().toLocaleString()
    });

    // Show success message
    setTimeout(() => {
        alert('💚 Your order has been submitted!\n\nWe will confirm receipt within 2 hours and start your inspection immediately.');
        resetForm();
    }, 1000);
}

// Store order data locally
function storeOrderData(orderData) {
    try {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        orders.push(orderData);
        localStorage.setItem('orders', JSON.stringify(orders));
        console.log('Order stored locally:', orderData);
    } catch (e) {
        console.error('Could not store order:', e);
    }
}

// ============================================
// NAVIGATION FUNCTIONS
// ============================================

function goBackToPayment() {
    document.getElementById('step-vin').style.display = 'none';
    document.getElementById('step-payment').style.display = 'block';
    
    setTimeout(() => {
        document.getElementById('payment-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function cancelOrder() {
    if (confirm('Are you sure you want to cancel? You can select a plan again.')) {
        document.getElementById('payment-section').style.display = 'none';
        document.getElementById('pricing').style.display = 'block';
        
        // Reset forms
        document.getElementById('vin-input').value = '';
        document.getElementById('phone-input').value = '';
        document.getElementById('payment-ss').value = '';
        
        setTimeout(() => {
            document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }
}

function resetForm() {
    document.getElementById('vin-input').value = '';
    document.getElementById('phone-input').value = '';
    document.getElementById('payment-ss').value = '';
    
    // Go back to pricing
    setTimeout(() => {
        document.getElementById('payment-section').style.display = 'none';
        document.getElementById('pricing').style.display = 'block';
        document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

function scrollToPlans() {
    document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
}

// ============================================
// FAQ ACCORDION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const faqItem = this.parentElement;
            const isActive = faqItem.classList.contains('active');

            // Close all other FAQs
            document.querySelectorAll('.faq-item').forEach(item => {
                item.classList.remove('active');
                item.querySelector('.faq-toggle').textContent = '+';
            });

            // Toggle current FAQ
            if (!isActive) {
                faqItem.classList.add('active');
                this.querySelector('.faq-toggle').textContent = '−';
            }
        });
    });

    // Initialize first QR code
    updateQRCode(500);

    // Set current year in contact form if needed
    const currentYear = new Date().getFullYear();
    console.log('Page loaded. Current year:', currentYear);
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Copy IBAN to clipboard
function copyIBAN() {
    const iban = BANK_IBAN;
    navigator.clipboard.writeText(iban).then(() => {
        alert('✅ IBAN copied to clipboard!');
    }).catch(() => {
        alert('Could not copy IBAN. Please copy manually: ' + iban);
    });
}

// Validate VIN format
function validateVIN(vin) {
    // Basic VIN validation (17 characters, alphanumeric)
    const vinRegex = /^[A-HJ-NPR-Z0-9]{17}$/i;
    return vinRegex.test(vin);
}

// Format phone number
function formatPhone(phone) {
    // Remove all non-digit characters
    let cleaned = phone.replace(/\D/g, '');
    
    // If it doesn't start with +, add + (assuming it's a country code)
    if (!phone.startsWith('+')) {
        if (cleaned.startsWith('92')) {
            return '+' + cleaned;
        }
    }
    return phone;
}
