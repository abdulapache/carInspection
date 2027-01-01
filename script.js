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

  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function() {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navMenu.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", function() {
        navMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }
});

// ========== PRICING MODAL FUNCTIONS ==========

const pricingPlans = {
  single: {
    title: "Single Car Inspection - $6.50",
    desc: "Get a complete VIN report for 1 vehicle with accident history, ownership data, theft/lien checks, and delivery in 20-30 minutes.",
    cars: 1,
    price: "$6.50",
    paymentUrl: "https://www.paypal.com/ncp/payment/USR3BXWVQQ878"
  },
  two: {
    title: "Two Car Inspection - $10",
    desc: "Get 2 complete VIN reports with full accident history, ownership data, and all checks. Best value - save $3!",
    cars: 2,
    price: "$10",
    paymentUrl: "https://www.paypal.com/ncp/payment/UW5T594B5GN2J"
  },
  premium: {
    title: "Premium Package - $12",
    desc: "Get 3 complete VIN reports for just $12! Full accident history, ownership data, theft/lien checks for all 3. Maximum savings!",
    cars: 3,
    price: "$12",
    paymentUrl: "https://www.paypal.com/ncp/payment/2NZ7WBCPFXNDA"
  }
};

let currentPlan = "single";
const whatsappNumber = "03122817816";

// ========== PAYMENT SECTION FUNCTIONS ==========

function selectPricing(plan) {
  currentPlan = plan;
  document.getElementById("payment-confirmation").style.display = "none";
  document.getElementById("vin-confirmation-section").style.display = "none";
  document.getElementById("vin-input").value = "";

  document.getElementById("payment-section").style.display = "block";

  const planData = pricingPlans[plan];
  document.getElementById("selected-plan-title").textContent = planData.title;
  document.getElementById("paypal-amount").textContent = planData.price;
  document.getElementById("paypal-checkout-button").onclick = function() {
    openPayPalModal(planData.paymentUrl);
  };
  
  // Setup WhatsApp link on button click
  document.getElementById("whatsapp-link").onclick = function(e) {
    e.preventDefault();
    sendViaWhatsApp(currentPlan);
  };
  
  // Scroll to payment section
  window.scrollTo({ top: document.getElementById("payment-section").offsetTop, behavior: "smooth" });
}

function openPayPalModal(paymentUrl) {
  const modal = document.getElementById("paypal-modal");
  document.getElementById("paypal-open-checkout").onclick = function() {
    const width = Math.min(720, window.screen.width - 40);
    const height = Math.min(760, window.screen.height - 40);
    const left = Math.max(0, (window.screen.width - width) / 2);
    const top = Math.max(0, (window.screen.height - height) / 2);
    window.open(
      paymentUrl,
      "paypalCheckout",
      `popup=yes,width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
  };
  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function closePayPalModal(showPaymentConfirmation) {
  document.getElementById("paypal-modal").style.display = "none";
  document.body.style.overflow = "";

  if (showPaymentConfirmation) {
    document.getElementById("payment-confirmation").style.display = "block";
    document.getElementById("vin-confirmation-section").style.display = "block";
    document.getElementById("vin-input").focus();
  }
}

document.querySelectorAll("[data-close-paypal-modal]").forEach(control => {
  control.addEventListener("click", function() {
    closePayPalModal(false);
  });
});

document.getElementById("paypal-payment-complete").addEventListener("click", function() {
  closePayPalModal(true);
});

function sendViaWhatsApp(plan) {
  const vin = document.getElementById("vin-input").value.trim();
  const planData = pricingPlans[plan];
  
  if (!vin) {
    alert("Please enter your VIN number");
    return;
  }
  
  // Format message with payment info and VIN
  const message = `I completed PayPal checkout for ${planData.title.split(" - ")[0]}.\n\nAmount: ${planData.price}\nVIN: ${vin}\n\nPlease verify the payment before processing my report.`;
  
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

