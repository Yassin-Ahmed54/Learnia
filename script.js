
// Dark Mode Toggle
const themeToggle = document.getElementById("themeToggle");
const htmlElement = document.documentElement;
const body = document.body;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem("theme") || "light-mode";
body.classList.add(currentTheme);

if (themeToggle) {
  updateThemeIcon(currentTheme);

  // Add smooth transition class after initial load
  setTimeout(() => {
    body.style.transition = "background-color 0.4s ease, color 0.4s ease";
  }, 100);

  // Theme toggle event listener
  themeToggle.addEventListener("click", () => {
    const isDarkMode = body.classList.contains("dark-mode");

    if (isDarkMode) {
      body.classList.remove("dark-mode");
      body.classList.add("light-mode");
      localStorage.setItem("theme", "light-mode");
      updateThemeIcon("light-mode");
    } else {
      body.classList.remove("light-mode");
      body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark-mode");
      updateThemeIcon("dark-mode");
    }
  });
}

function updateThemeIcon(theme) {
  if (!themeToggle) return;
  const icon = themeToggle.querySelector("i");
  if (theme === "dark-mode") {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
    icon.style.animation = "spin 0.6s ease-in-out";
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
    icon.style.animation = "spin 0.6s ease-in-out";
  }
}

// Smooth scroll behavior for navigation links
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

// Add active class to nav links on scroll
window.addEventListener("scroll", () => {
  let current = "";
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").slice(1) === current) {
      link.classList.add("active");
    }
  });
});

// Notification signup
document
  .querySelector(".notification-signup button")
  ?.addEventListener("click", function () {
    const email = document.querySelector(".notification-signup input").value;
    if (email && email.includes("@")) {
      alert("Thank you for subscribing! We'll notify you soon.");
      document.querySelector(".notification-signup input").value = "";
    } else {
      alert("Please enter a valid email address.");
    }
  });

// Add animation on scroll
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      // Remove inline styles previously added if any
      entry.target.style.opacity = "";
      entry.target.style.transform = "";
    }
  });
}, observerOptions);

document.querySelectorAll(".skill-card, .animate-on-scroll").forEach((card) => {
  card.classList.add("animate-on-scroll");
  observer.observe(card);
});


// Collapse navbar when a link is clicked (on mobile)
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navbarCollapse = document.getElementById("navbarMenu");
    if (navbarCollapse.classList.contains("show")) {
      new bootstrap.Collapse(navbarCollapse).hide();
    }
  });
});

// Back to Top Button Logic
const backToTopBtn = document.getElementById("backToTopBtn");

if (backToTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.add("show");
    } else {
      backToTopBtn.classList.remove("show");
    }
  });

  backToTopBtn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Login Form Validation
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    const emailInput = document.getElementById('loginEmail');
    const passwordInput = document.getElementById('loginPassword');
    const emailGroup = emailInput.closest('.input-group-custom');
    const passwordGroup = passwordInput.closest('.input-group-custom');

    // Basic email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(emailInput.value.trim())) {
      emailGroup.classList.add('error');
      isValid = false;
    } else {
      emailGroup.classList.remove('error');
    }

    if (passwordInput.value.length < 8) {
      passwordGroup.classList.add('error');
      isValid = false;
    } else {
      passwordGroup.classList.remove('error');
    }

    if (isValid) {
      // Simulate successful login
      const btn = loginForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
      btn.disabled = true;

      setTimeout(() => {
        alert("Login successful! Welcome back.");
        btn.innerHTML = originalText;
        btn.disabled = false;
        loginForm.reset();
        window.location.href = "index.html"; // Redirect to homepage
      }, 1500);
    }
  });

  // Remove error styling on typing
  const inputs = loginForm.querySelectorAll('input');
  inputs.forEach(input => {
    input.addEventListener('input', function () {
      this.closest('.input-group-custom').classList.remove('error');
    });
  });
}

// Signup Form Validation
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    const nameInput = document.getElementById('signupName');
    const emailInput = document.getElementById('signupEmail');
    const passwordInput = document.getElementById('signupPassword');
    const confirmPasswordInput = document.getElementById('signupConfirmPassword');
    const termsCheck = document.getElementById('termsCheck');

    // Groups
    const nameGroup = nameInput.closest('.input-group-custom');
    const emailGroup = emailInput.closest('.input-group-custom');
    const passwordGroup = passwordInput.closest('.input-group-custom');
    const confirmPasswordGroup = confirmPasswordInput.closest('.input-group-custom');
    const termsError = document.getElementById('termsError');

    // Basic email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameInput.value.trim().length < 2) {
      nameGroup.classList.add('error');
      isValid = false;
    } else {
      nameGroup.classList.remove('error');
    }

    if (!emailRegex.test(emailInput.value.trim())) {
      emailGroup.classList.add('error');
      isValid = false;
    } else {
      emailGroup.classList.remove('error');
    }

    if (passwordInput.value.length < 8) {
      passwordGroup.classList.add('error');
      isValid = false;
    } else {
      passwordGroup.classList.remove('error');
    }

    if (confirmPasswordInput.value !== passwordInput.value || confirmPasswordInput.value === "") {
      confirmPasswordGroup.classList.add('error');
      isValid = false;
    } else {
      confirmPasswordGroup.classList.remove('error');
    }

    if (!termsCheck.checked) {
      termsError.style.display = 'block';
      isValid = false;
    } else {
      termsError.style.display = 'none';
    }

    if (isValid) {
      // Simulate successful sign up
      const btn = signupForm.querySelector('button[type="submit"]');
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
      btn.disabled = true;

      setTimeout(() => {
        alert("Account created successfully! Welcome to Learnia.");
        btn.innerHTML = originalText;
        btn.disabled = false;
        signupForm.reset();
        window.location.href = "login.html"; // Redirect to login
      }, 1500);
    }
  });

  // Remove error styling on typing
  const inputs = signupForm.querySelectorAll('input');
  inputs.forEach(input => {
    input.addEventListener('input', function () {
      if (this.type === 'checkbox') {
        document.getElementById('termsError').style.display = 'none';
      } else {
        this.closest('.input-group-custom').classList.remove('error');
      }
    });
  });
}

const mail = document.getElementById('mail')
if (mail) {
  mail.addEventListener('input', () => {
    const r_mail = document.getElementById('r-mail')
    r_mail.textContent = ""
    if (mail.value.indexOf('@') === -1 || mail.value.indexOf('.') === -1) {
      r_mail.textContent = "enter valid mail"
      r_mail.style.color = "#ffffff"
      r_mail.style.textTransform = "capitalize"
      r_mail.style.fontSize = "20px"
      r_mail.style.transition = "all 0.4s linear"
    }
    else {
      r_mail.textContent = ""
    }
  })
}

// Dashboard Course Filtering Logic
function initCourseFilters() {
  const tabButtons = document.querySelectorAll('.dashboard-tabs .tab-btn');
  const courseItems = document.querySelectorAll('.course-list-item');

  if (tabButtons.length > 0 && courseItems.length > 0) {
    tabButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all buttons
        tabButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filter = (button.dataset.filter || button.textContent).trim().toLowerCase();

        courseItems.forEach(item => {
          const statusBadge = item.querySelector('.status-badge');
          const isCompleted = statusBadge && statusBadge.classList.contains('status-completed');
          const isInProgress = statusBadge && (statusBadge.classList.contains('status-in-progress') || statusBadge.textContent.toLowerCase().includes('in progress'));

          if (filter === 'all') {
            item.style.display = 'grid';
          } else if (filter === 'in-progress') {
            item.style.display = isInProgress ? 'grid' : 'none';
          } else if (filter === 'completed') {
            item.style.display = isCompleted ? 'grid' : 'none';
          }
        });
      });
    });
  }
}

// Run on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCourseFilters);
} else {
  initCourseFilters();
}
