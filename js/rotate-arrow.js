const pagesCollapse = document.getElementById("pagesCollapse");
const servicesCollapse = document.getElementById("servicesCollapse");

const pagesArrow = document.getElementById("pagesArrow");
const servicesArrow = document.getElementById("servicesArrow");

pagesCollapse.addEventListener("show.bs.collapse", () => {
  pagesArrow.classList.add("rotate-180");
});

pagesCollapse.addEventListener("hide.bs.collapse", () => {
  pagesArrow.classList.remove("rotate-180");
});

servicesCollapse.addEventListener("show.bs.collapse", () => {
  servicesArrow.classList.add("rotate-180");
});

servicesCollapse.addEventListener("hide.bs.collapse", () => {
  servicesArrow.classList.remove("rotate-180");
});

// ------------------------------------------------------------------

// Initialize Swiper
document.addEventListener("DOMContentLoaded", function () {
  const portfolioSwiper = new Swiper(".portfolio-swiper-container", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    autoplay: {
      delay: 4000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      576: {
        slidesPerView: 1.5,
        spaceBetween: 20,
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 30,
      },
      992: {
        slidesPerView: 2.5,
        spaceBetween: 30,
      },
      1200: {
        slidesPerView: 3,
        spaceBetween: 30,
      },
    },
  });

  // Form submission handling
  const contactForm = document.querySelector(".contact-form-container");
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Add loading state to button
    const submitButton = this.querySelector(".contact-submit-button");
    const originalText = submitButton.textContent;
    submitButton.textContent = "Sending...";
    submitButton.disabled = true;

    // Simulate form submission
    setTimeout(() => {
      alert("Thank you for your message! We will get back to you soon.");
      this.reset();
      submitButton.textContent = originalText;
      submitButton.disabled = false;
    }, 2000);
  });

  // Add hover effects to portfolio cards
  const portfolioCards = document.querySelectorAll(".portfolio-project-card");
  portfolioCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Add click effects to live view buttons
  const liveViewButtons = document.querySelectorAll(
    ".portfolio-live-view-button"
  );
  liveViewButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();

      // Add ripple effect
      const ripple = document.createElement("span");
      ripple.style.cssText = `
                        position: absolute;
                        border-radius: 50%;
                        background: rgba(255,255,255,0.3);
                        transform: scale(0);
                        animation: ripple 0.6s linear;
                        pointer-events: none;
                        width: 100px;
                        height: 100px;
                        left: 50%;
                        top: 50%;
                        margin-left: -50px;
                        margin-top: -50px;
                    `;

      this.style.position = "relative";
      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });
});

// -------------------------------------------------------------------------

// Newsletter form handling
document.addEventListener("DOMContentLoaded", function () {
  const newsletterForm = document.getElementById("newsletterForm");
  const emailInput = document.getElementById("newsletterEmail");
  const submitButton = newsletterForm.querySelector(
    ".newsletter-submit-button"
  );

  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = emailInput.value.trim();

    if (email) {
      // Add loading state
      const originalIcon = submitButton.innerHTML;
      submitButton.innerHTML =
        '<i class="fas fa-spinner fa-spin newsletter-submit-icon"></i>';
      submitButton.disabled = true;

      // Simulate API call
      setTimeout(() => {
        // Success state
        submitButton.innerHTML =
          '<i class="fas fa-check newsletter-submit-icon"></i>';
        submitButton.style.backgroundColor = "#22c55e";

        // Show success message
        showNotification(
          "Thank you for subscribing to our newsletter!",
          "success"
        );

        // Reset form
        emailInput.value = "";

        // Reset button after 2 seconds
        setTimeout(() => {
          submitButton.innerHTML = originalIcon;
          submitButton.style.backgroundColor = "";
          submitButton.disabled = false;
        }, 2000);
      }, 1500);
    }
  });

  // Add hover effects to navigation links
  const navLinks = document.querySelectorAll(".footer-nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      this.style.paddingLeft = "10px";
    });

    link.addEventListener("mouseleave", function () {
      this.style.paddingLeft = "0";
    });
  });

  // Add click effects to social links
  const socialLinks = document.querySelectorAll(".footer-social-link");
  socialLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      // Add click animation
      this.style.transform = "translateY(-5px) scale(0.95)";

      setTimeout(() => {
        this.style.transform = "translateY(-5px) scale(1)";
      }, 150);

      // Show notification based on social platform
      const platform = this.classList.contains("facebook-link")
        ? "Facebook"
        : this.classList.contains("twitter-link")
        ? "Twitter"
        : this.classList.contains("instagram-link")
        ? "Instagram"
        : "Pinterest";

      showNotification(`Opening ${platform} page...`, "info");
    });
  });

  // Email input validation
  emailInput.addEventListener("input", function () {
    const email = this.value;
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (email && !isValid) {
      this.style.borderColor = "#ef4444";
    } else {
      this.style.borderColor = "";
    }
  });
});

// Notification function
function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.style.cssText = `
                position: fixed;
                top: 100px;
                right: 20px;
                background: ${
                  type === "success"
                    ? "#22c55e"
                    : type === "error"
                    ? "#ef4444"
                    : "#3b82f6"
                };
                color: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.2);
                z-index: 1000;
                font-size: 0.9rem;
                font-weight: 500;
                max-width: 300px;
                transform: translateX(100%);
                transition: transform 0.3s ease;
            `;
  notification.textContent = message;

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});
