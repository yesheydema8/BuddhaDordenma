/**
 * Buddha Dordenma Website - Enhanced JavaScript
 * Handles navigation, interactive features, animations, and Bhutanese rituals
 *
 * @format
 */

// ===== DOM ELEMENTS =====
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");
const mainContent = document.getElementById("mainContent");
const pages = document.querySelectorAll(".page");
const filterBtns = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");
const donationForm = document.getElementById("donationForm");
const ctaButtons = document.querySelectorAll(".cta-buttons .btn");
const timelineItems = document.querySelectorAll(".timeline-item");
const timelineModal = document.getElementById("timelineModal");
const donationModal = document.getElementById("donationModal");
const langBtns = document.querySelectorAll(".lang-btn");
const langFooterBtns = document.querySelectorAll(".lang-footer-btn");

// Grab all sections and nav links
const sections = document.querySelectorAll("section"); // each page section must have an id
const navLink = document.querySelectorAll(".nav-link");

// Create observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // remove active from all links
        navLinks.forEach((link) => link.classList.remove("active"));
        // add active to the matching link
        const id = entry.target.getAttribute("id");
        document
          .querySelector(`.nav-link[data-page="${id}"]`)
          .classList.add("active");
      }
    });
  },
  { threshold: 0.6 }, // 60% of section visible = active
);

// Observe each section
sections.forEach((section) => observer.observe(section));

// Timeline data
const timelineData = {
  Prophecy: {
    title: "Ancient Prophecy of Dorje Lingpa",
    image: "", // Placeholder image
    description:
      "The construction of the Buddha Dordenma fulfills an ancient prophecy from Tertön Dorje Lingpa and Drubwang Lama Sonam Zangpo, foretelling that a great image of the Buddha built at the boundary of Wang and Paro (Wangpar Tsam) would avert war, disease, and bring peace to the Kingdom of Bhutan.",
    sponsors: "Prophecy and Spiritual Guidance",
    quote:
      '"If a statue of the Buddha is built at Wangpar Tsam, it will temporarily avert war and, ultimately, bring peace to the world." - Tertön Dorje Lingpa (Prophecy)',
  },
  1990: {
    title: "~1990 - Vision of Thrizin Rinpoche",
    image: "", // Placeholder image
    description:
      "The initial seed for constructing the statue was planted by His Eminence Thrizin Rinpoche Tshering Wangdi, Chairman of the Menjong Choethuen Tshogpa. His vision was to create a marvelous image of the Victorious One, an image that liberates upon seeing, to benefit all sentient beings.",
    sponsors: "Thrizin Rinpoche and Early Patrons",
    quote:
      '"The root of Dharma is the Bodhicitta mind, and the practice of love and compassion must be cultivated." - Thrizin Rinpoche',
  },
  2005: {
    title: "2005 - Royal Approval & Groundbreaking",
    image: "",
    description:
      "\n\nFollowing the command of His Holiness the 70th Je Khenpo, Truelku Jigme Choeda, and a royal decree from His Majesty the Fourth Druk Gyalpo, the project received final approval. The groundbreaking ceremony was held on the 8th day of the 10th lunar month, marked by a rainbow encircling the sun—an auspicious sign.",
    sponsors: "Royal Patronage, Spiritual Leadership, Bhutanese Government",
    quote:
      '"This vision is not just for Bhutan, but for the world." - Lam Tshering Wangdi',
  },
  2006: {
    title: "2006 - Construction Begins in Nanjing",
    image: "client/public/images/2construction.jpg",
    description:
      "After an extensive search, the casting was entrusted to master artisans Mr. Mi and Mr. Li in Nanjing, China. The statue was constructed from over 900 tonnes of bronze and precious metals, including 12kg of pure gold for the crown ornament.",
    sponsors: "Mr. Peter Teo (Principal Sponsor), International Donors",
    quote:
      '"The statue rises as a beacon of hope for all sentient beings." - Lam Tshering Wangdi',
  },
  2015: {
    title: "2015 - Grand Inauguration",
    image: "client/public/images/4.jpg",
    description:
      "The Buddha Dordenma was officially inaugurated on September 25, 2015. The meditation hall beneath the statue contains 100,000 eight-inch-tall and 25,000 twelve-inch-tall gold-gilded Buddha statues, fulfilling the vision of the benefactors.",
    sponsors: "All International Donors and Contributors",
    quote:
      '"Today, we celebrate the completion of this sacred vision." - His Majesty',
  },
  Present: {
    title: "Present – Living Heritage & Center of Peace",
    image: "client/public/images/20.jpeg",
    description:
      "Today, Kuensel Phodrang continues to be a center of devotion, meditation, and cultural celebration. Annual ceremonies are held, and the site serves as a powerful source of merit, ensuring the flourishing of the Dharma and the well-being of the nation.",
    sponsors: "Local Monastic Body, Bhutanese Community",
    quote: '"The Buddha continues to inspire peace and prosperity for all."',
  },
};

// ===== MOBILE MENU TOGGLE =====
menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu when a link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const page = link.getAttribute("data-page");
    showPage(page);
    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// ===== PAGE NAVIGATION =====
function showPage(pageName) {
  // Hide all pages
  pages.forEach((page) => {
    page.classList.remove("active");
  });

  // Show selected page
  const selectedPage = document.getElementById(pageName);
  if (selectedPage) {
    selectedPage.classList.add("active");
    window.scrollTo(0, 0);
  }

  // Update active nav link
  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("data-page") === pageName) {
      link.classList.add("active");
    }
  });
}

// CTA buttons navigation
ctaButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const page = btn.getAttribute("data-page");
    showPage(page);
  });
});

// ===== EVENT FILTERING =====
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"));
    // Add active class to clicked button
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    filterEvents(filter);
  });
});

function filterEvents(filter) {
  eventCards.forEach((card) => {
    if (filter === "all") {
      card.classList.remove("hidden");
    } else {
      const category = card.getAttribute("data-category");
      if (category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    }
  });
}

// ===== TIMELINE MODAL =====
timelineItems.forEach((item) => {
  item.addEventListener("click", () => {
    const year = item.getAttribute("data-year");
    const data = timelineData[year];

    if (data) {
      document.getElementById("modalTitle").textContent = data.title;

      const modalImage = document.getElementById("modalImage");
      if (data.image && data.image.trim() !== "") {
        modalImage.src = data.image;
        modalImage.style.display = "block"; // show image if exists
      } else {
        modalImage.src = ""; // clear src
        modalImage.style.display = "none"; // hide image if not provided
      }

      document.getElementById("modalDescription").textContent =
        data.description;
      document.getElementById("modalSponsors").textContent = data.sponsors;
      document.getElementById("modalQuote").textContent = data.quote;

      timelineModal.classList.add("show");
    }
  });
});

// Close modal
document.querySelectorAll(".modal-close").forEach((closeBtn) => {
  closeBtn.addEventListener("click", (e) => {
    e.target.closest(".modal").classList.remove("show");
  });
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    e.target.classList.remove("show");
  }
});

// ===== DONATION FORM HANDLING =====
if (donationForm) {
  donationForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("donorName").value;
    const statueSelect = document.getElementById("statueType");
    const statueText = statueSelect.options[statueSelect.selectedIndex].text;

    const thankYouMessage = `Thank you, ${name}! Your request for a ${statueText} has been received. Please complete the bank transfer to account 652418807.`;
    document.getElementById("donationThankYou").textContent = thankYouMessage;

    donationModal.classList.add("show");
    donationForm.reset();
  });
}

// ===== INTERACTIVE RITUALS =====
function lightButterLamp() {
  showRitualMessage(
    "",
    "You have lit a butter lamp",
    "May this light dispel darkness and bring peace to all beings.",
  );
}

function offerKhadar() {
  showRitualMessage(
    "",
    "You have offered a Khadar",
    "Your white scarf symbolizes purity and respect. May it bring blessings.",
  );
}

function sendPrayer() {
  const prayer = prompt("Share your prayer or wishes (optional):");
  if (prayer !== null) {
    showRitualMessage(
      "",
      "Your prayer has been sent",
      "The monastic community will include your prayers in their daily meditations.",
    );
  }
}

function showRitualMessage(icon, title, message) {
  const modal = document.createElement("div");
  modal.className = "modal show";
  modal.innerHTML = `
        <div class="modal-content" style="text-align: center;">
            <span class="modal-close">&times;</span>
            <div class="modal-body">
                <div style="font-size: 4rem; margin-bottom: 1.5rem;">${icon}</div>
                <h3 style="color: #6B1E1E; margin-bottom: 1rem;">${title}</h3>
                <p style="color: #666666; margin-bottom: 1.5rem;">${message}</p>
                <p style="color: #C9A227; font-style: italic; font-weight: 600;">May your offering bring spiritual merit and peace.</p>
            </div>
        </div>
    `;

  document.body.appendChild(modal);

  modal.querySelector(".modal-close").addEventListener("click", () => {
    modal.remove();
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.remove();
    }
  });
}

// ===== EVENT RSVP AND LIVESTREAM =====
function rsvpEvent(eventName) {
  alert(
    `Thank you for your interest in ${eventName}!\n\nYour RSVP has been recorded. You will receive a confirmation email shortly.\n\nMay you have a blessed experience at this sacred event.`,
  );
}

function watchLivestream(eventId) {
  alert(
    `Livestream for this event will be available during the event time.\n\nPlease check back on the event date to join the livestream.\n\nOm Mani Padme Hum 🙏`,
  );
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.animation = "fadeInUp 0.6s ease-out forwards";
      scrollObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all fade-in-up elements
document.querySelectorAll(".fade-in-up").forEach((el) => {
  el.style.opacity = "0";
  scrollObserver.observe(el);
});

// ===== PARALLAX EFFECT FOR HERO =====
const hero = document.querySelector(".hero");
if (hero) {
  window.addEventListener("scroll", () => {
    const scrollPosition = window.scrollY;
    hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
  });
}

// ===== PROGRESS BAR ANIMATION =====
const progressBars = document.querySelectorAll(".progress-fill");
const progressObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const width = entry.target.style.width;
        entry.target.style.width = "0";
        setTimeout(() => {
          entry.target.style.width = width;
        }, 100);
        progressObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

progressBars.forEach((bar) => {
  progressObserver.observe(bar);
});

// ===== KEYBOARD NAVIGATION =====
document.addEventListener("keydown", (e) => {
  // Close modals with Escape key
  if (e.key === "Escape") {
    document.querySelectorAll(".modal.show").forEach((modal) => {
      modal.classList.remove("show");
    });
    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
  }
});

// ===== ACCESSIBILITY IMPROVEMENTS =====
document.querySelectorAll(".btn, .filter-btn, .nav-link").forEach((element) => {
  element.setAttribute("tabindex", "0");
  element.addEventListener("keypress", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      element.click();
    }
  });
});

// ===== INITIALIZATION =====
console.log("Buddha Dordenma Website - Enhanced Version Initialized");

// Set home page as active on load
showPage("home");

// ===== PERFORMANCE OPTIMIZATION =====
if ("IntersectionObserver" in window) {
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        observer.unobserve(img);
      }
    });
  });

  document.querySelectorAll("img[data-src]").forEach((img) => {
    imageObserver.observe(img);
  });
}

// ===== ERROR HANDLING =====
window.addEventListener("error", (event) => {
  console.error("Error:", event.error);
});

window.addEventListener("unhandledrejection", (event) => {
  console.error("Unhandled promise rejection:", event.reason);
});

// ===== SMOOTH SCROLL BEHAVIOR =====
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#" && href !== "#mainContent") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  });
});

// ===== UTILITY FUNCTIONS =====
function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString("en-US", options);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ===== DOCUMENT READY STATE =====
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM fully loaded");
  });
} else {
  console.log("DOM already loaded");
}

// ===== EXPORT FUNCTIONS FOR TESTING =====
if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    showPage,
    filterEvents,
    formatDate,
    debounce,
    lightButterLamp,
    offerKhadar,
    sendPrayer,
    rsvpEvent,
    watchLivestream,
  };
}
