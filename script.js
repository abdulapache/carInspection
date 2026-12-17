// ========== CAROUSEL FUNCTIONS ==========
let currentSlideIndex = 1;

function changeSlide(n) {
  showSlides(currentSlideIndex += n);
}

function currentSlide(n) {
  showSlides(currentSlideIndex = n);
}

function showSlides(n) {
  const slides = document.getElementsByClassName("carousel-slide");
  const dots = document.getElementsByClassName("dot");
  
  if (n > slides.length) { currentSlideIndex = 1; }
  if (n < 1) { currentSlideIndex = slides.length; }
  
  for (let i = 0; i < slides.length; i++) {
    slides[i].classList.remove("show");
  }
  for (let i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  
  slides[currentSlideIndex - 1].classList.add("show");
  dots[currentSlideIndex - 1].classList.add("active");
}

// Auto-rotate carousel every 5 seconds
let carouselTimer = setInterval(() => {
  changeSlide(1);
}, 5000);

// Initialize carousel on page load
document.addEventListener('DOMContentLoaded', function() {
  showSlides(currentSlideIndex);
});

// ========== SAFEPAY INTEGRATION ==========
// Keys should be loaded from environment variables in production
const SAFEPAY_PUBLIC_KEY = window.SAFEPAY_PUBLIC_KEY || "sec_c1427cd6-ebfe-495d-93c9-aa8290d81538";

function initializeSafePayButton(amount, planName) {
  const container = document.getElementById("safepay-button-container");
  container.innerHTML = ""; // Clear existing button
  
  if (typeof Safepay === 'undefined') {
    console.error('SafePay script not loaded');
    container.innerHTML = '<p style="color: red;">Payment system loading... please refresh</p>';
    return;
  }

  const safepay = new Safepay(SAFEPAY_PUBLIC_KEY);
  
  const paymentElement = safepay.createPaymentElement();
  
  // Create checkout form
  const form = document.createElement('form');
  form.id = 'safepay-form';
  form.style.display = 'flex';
  form.style.flexDirection = 'column';
  form.style.gap = '1rem';
  
  const paymentDiv = document.createElement('div');
  paymentDiv.appendChild(paymentElement);
  form.appendChild(paymentDiv);
  
  const submitBtn = document.createElement('button');
  submitBtn.type = 'button';
  submitBtn.className = 'btn btn-primary btn-large';
  submitBtn.style.width = '100%';
  submitBtn.textContent = `Pay ${amount} with SafePay`;
  submitBtn.onclick = (e) => handleSafePaySubmit(e, safepay, amount, planName);
  form.appendChild(submitBtn);
  
  container.appendChild(form);
}

function handleSafePaySubmit(e, safepay, amount, planName) {
  e.preventDefault();
  
  const vin = document.getElementById("vin-input").value.trim();
  if (!vin) {
    alert("Please enter your VIN number");
    return;
  }

  // Create payment request
  const paymentRequest = {
    amount: parseInt(amount.replace('$', '')) * 100, // Convert to cents
    currency: 'USD',
    description: `${planName} - VIN: ${vin}`,
    metadata: {
      vin: vin,
      plan: planName
    },
    return_url: window.location.origin + '/success',
    cancel_url: window.location.href
  };

  safepay.createPayment(paymentRequest).then(result => {
    if (result.status === 'success') {
      alert('Payment successful! Check your email for confirmation.');
      goBackToPlans();
      document.getElementById("vin-input").value = "";
    } else {
      alert('Payment failed. Please try again.');
    }
  }).catch(error => {
    console.error('Payment error:', error);
    alert('An error occurred. Please try again.');
  });
}

// ========== PRICING MODAL FUNCTIONS ==========

const pricingPlans = {
  single: {
    title: "Single Car Inspection - $6.50",
    desc: "Get a complete VIN report for 1 vehicle with accident history, ownership data, theft/lien checks, and delivery in 20-30 minutes.",
    cars: 1,
    price: "$6.50"
  },
  two: {
    title: "Two Car Inspection - $10",
    desc: "Get 2 complete VIN reports with full accident history, ownership data, and all checks. Best value - save $3!",
    cars: 2,
    price: "$10"
  },
  premium: {
    title: "Premium Package - $12",
    desc: "Get 3 complete VIN reports for just $12! Full accident history, ownership data, theft/lien checks for all 3. Maximum savings!",
    cars: 3,
    price: "$12"
  }
};

let currentPlan = "single";
const whatsappNumber = "03122817816"; // Your WhatsApp number
const ibanNumber = "PK94UNIL0109000420546865";
const bankName = "UBL";
const ownerName = "Danish Kaleem";

function openPricingModal(plan) {
  currentPlan = plan;
  const modal = document.getElementById("pricingModal");
  const planData = pricingPlans[plan];

  // Update modal title and description
  document.getElementById("modalTitle").textContent = planData.title;
  document.getElementById("modalDesc").textContent = planData.desc;

  // Update QR code with WhatsApp link
  const qrData = encodeURIComponent(`Hi, I want to order ${planData.title.split(" - ")[0]}. My VIN is:`);
  document.getElementById("qrCode").src = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https%3A%2F%2Fwa.me%2F${whatsappNumber}%3Ftext%3D${qrData}`;

  // Clear VIN input
  document.getElementById("vinInput").value = "";

  // Show modal
  modal.classList.add("show");
  document.body.style.overflow = "hidden";
}

function closePricingModal() {
  const modal = document.getElementById("pricingModal");
  modal.classList.remove("show");
  document.body.style.overflow = "auto";
}

function switchTab(tabName) {
  // Hide all tab contents
  document.querySelectorAll(".tab-content").forEach(tab => {
    tab.classList.remove("active");
  });

  // Remove active class from all buttons
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  // Show selected tab
  document.getElementById(tabName + "-tab").classList.add("active");

  // Add active class to clicked button
  event.target.classList.add("active");
}

function copyToClipboard(bankType) {
  let details = "";

  if (bankType === "UK") {
    details = `Account Name: AutoTrust Inspect Ltd
Sort Code: 04-00-04
Account Number: 12345678
IBAN: GB82 WEST 1234 5698 7654 32`;
  } else if (bankType === "USA") {
    details = `Account Name: AutoTrust Inspect LLC
Routing Number: 021000021
Account Number: 9876543210
Bank: Chase Bank (JPMC)`;
  }

  navigator.clipboard.writeText(details).then(() => {
    // Show feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = "✓ Copied!";
    btn.style.background = "#61e3ff";
    btn.style.color = "#0f172a";

    setTimeout(() => {
      btn.textContent = originalText;
      btn.style.background = "";
      btn.style.color = "";
    }, 2000);
  }).catch(() => {
    alert("Failed to copy. Please copy manually.");
  });
}

function sendToWhatsApp() {
  const vinInput = document.getElementById("vinInput").value.trim();
  const planData = pricingPlans[currentPlan];

  if (!vinInput) {
    alert("Please enter at least one VIN number");
    return;
  }

  // Format message
  let message = `Hi! I would like to order the ${planData.title.split(" - ")[0]} inspection plan.\n\n`;
  message += `Price: ${planData.price}\n`;
  message += `Number of cars: ${planData.cars}\n`;
  message += `VIN(s): ${vinInput}\n\n`;
  message += `I have made the payment. Please send me the inspection report(s).`;

  // WhatsApp URL with pre-filled message
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

  // Close modal after sending
  setTimeout(() => {
    closePricingModal();
  }, 500);
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById("pricingModal");
  if (event.target === modal) {
    closePricingModal();
  }
};

// ========== PAYMENT SECTION FUNCTIONS ==========

function selectPricing(plan) {
  // Store the selected plan
  currentPlan = plan;
  
  // Hide pricing cards and show payment section
  document.getElementById("payment-section").style.display = "block";
  
  // Update payment details
  const planData = pricingPlans[plan];
  document.getElementById("payment-amount").textContent = planData.price;
  document.getElementById("selected-plan-title").textContent = planData.title;
  document.getElementById("safepay-amount").textContent = planData.price;
  
  // Initialize SafePay button
  setTimeout(() => {
    initializeSafePayButton(planData.price, planData.title.split(" - ")[0]);
  }, 500);
  
  // Setup WhatsApp link on button click
  document.getElementById("whatsapp-link").onclick = function(e) {
    e.preventDefault();
    sendViaWhatsApp(currentPlan);
  };
  
  // Scroll to payment section
  window.scrollTo({ top: document.getElementById("payment-section").offsetTop, behavior: "smooth" });
}

function sendViaWhatsApp(plan) {
  const vin = document.getElementById("vin-input").value.trim();
  const planData = pricingPlans[plan];
  
  if (!vin) {
    alert("Please enter your VIN number");
    return;
  }
  
  // Format message with payment info and VIN
  const message = `Payment done for ${planData.title.split(" - ")[0]}.\n\nAmount: ${planData.price}\nVIN: ${vin}`;
  
  // WhatsApp URL with pre-filled message (remove leading 0 and add country code 92)
  const formattedNumber = whatsappNumber.replace(/^0/, '92');
  const whatsappURL = `https://wa.me/${formattedNumber}?text=${encodeURIComponent(message)}`;
  
  // Open WhatsApp
  window.open(whatsappURL, "_blank");
}

function goBackToPlans() {
  document.getElementById("payment-section").style.display = "none";
  document.getElementById("pricing").scrollIntoView({ behavior: "smooth" });
}

// Scroll function for Order Now button
function scrollToPlans() {
  document.getElementById("pricing").scrollIntoView({ behavior: "smooth" });
}

// ========== FAQ ACCORDION ==========
document.querySelectorAll('.faq-question').forEach(button => {
    button.addEventListener('click', () => {
        const faqItem = button.parentElement;
        
        // Close other items
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
            }
        });
        
        faqItem.classList.toggle('active');
    });
});

// Contact Form
if (document.getElementById('contactForm')) {
    document.getElementById('contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        e.target.reset();
    });
}

// Close modal functionality for newer pricing modal
window.addEventListener('load', function() {
  const closeBtn = document.querySelector('.modal .close');
  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      closePricingModal();
    });
  }
});

