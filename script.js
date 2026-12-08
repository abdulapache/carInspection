const revealItems = document.querySelectorAll(".reveal-on-scroll");
const counters = document.querySelectorAll(".counter");
const heroMedia = document.querySelector(".hero-media img");
const contactForm = document.querySelector(".contact-form");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.15 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const animateCounter = (counter) => {
  const target = Number(counter.dataset.target);
  const duration = 1800;
  const start = performance.now();

  const update = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const current = Math.floor(target * progress);
    counter.textContent = current.toString();
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  };

  requestAnimationFrame(update);
};

const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animateCounter(entry.target);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.4 }
);

counters.forEach((counter) => counterObserver.observe(counter));

window.addEventListener("mousemove", (event) => {
  if (!heroMedia) return;
  const offsetX = (event.clientX / window.innerWidth - 0.5) * 8;
  const offsetY = (event.clientY / window.innerHeight - 0.5) * 8;
  heroMedia.style.transform = `scale(1.08) translate(${offsetX}px, ${offsetY}px)`;
});

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const vinInput = contactForm.querySelector('input[name="vin"]');
    const vinValue = vinInput.value.trim();

    if (vinValue.length !== 17) {
      alert("Please enter a valid 17-character VIN number.");
      vinInput.focus();
      return;
    }

    alert("Thanks! Your request is submitted. Our team will contact you shortly.");
    contactForm.reset();
  });
}
