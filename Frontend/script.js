// ---------------------------
// Basic DOM helpers
// ---------------------------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

// ---------------------------
// MOBILE MENU TOGGLE
// ---------------------------
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileBtn && mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Close mobile menu on navigation click (good UX)
$$('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
        if (navLinks.classList.contains('show')) navLinks.classList.remove('show');
    });
});

// ---------------------------
// HERO FORM SUBMISSION
// ---------------------------
// HERO FORM BACKEND CONNECTED
const heroForm = document.querySelector(".hero-form");

if (heroForm) {
  heroForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fullName = heroForm.querySelector("input[placeholder='Full Name']").value;
    const email = heroForm.querySelector("input[placeholder='Email']").value;
    const phone = heroForm.querySelector("input[placeholder='Phone Number']").value;

    // Send to Backend
    const response = await fetch("http://localhost:5000/api/leads/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, email, phone }),
    });

    const result = await response.json();

    if (result.success) {
      alert("Your details were submitted successfully!");
      heroForm.reset();
    } else {
      alert("Error submitting form.");
    }
  });
}


// ---------------------------
// NEWSLETTER FORM SUBMISSION
// ---------------------------
const subscribeForm = document.getElementById('subscribeForm');

if (subscribeForm) {
    subscribeForm.addEventListener('submit', async function (e) {
        e.preventDefault();

        const email = (document.getElementById('email').value || '').trim();

        if (!email) {
            alert("Please enter an email address!");
            return;
        }

        try {
            const response = await fetch("http://localhost:5000/api/subscribe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.message || "Subscription failed");
                return;
            }

            alert("Subscribed Successfully!");
            subscribeForm.reset();

        } catch (error) {
            console.error(error);
            alert("Server error — please try again later.");
        }
    });
}


// ---------------------------
// BUTTON CLICK EFFECTS (tiny animation)
// ---------------------------
$$('button').forEach(btn => {
    btn.addEventListener('mousedown', () => btn.style.transform = 'scale(0.96)');
    btn.addEventListener('mouseup', () => btn.style.transform = '');
    btn.addEventListener('mouseleave', () => btn.style.transform = '');
});

// ---------------------------
// SMOOTH SCROLLING for anchor links
// ---------------------------
$$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const top = target.getBoundingClientRect().top + window.scrollY - 60; // adjust offset
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

// ---------------------------
// REVEAL ON SCROLL - add class when element enters view
// ---------------------------
const revealElements = $$('.feature-box, .project-card, .client-card, .gallery-box');

function revealOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;
    revealElements.forEach(el => {
        const boxTop = el.getBoundingClientRect().top;
        if (boxTop < triggerBottom) el.classList.add('show-animation');
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ---------------------------
// PROJECTS "SHOW MORE / SHOW LESS" (scrolling / hide extra cards)
// ---------------------------
const toggleBtn = document.getElementById('toggleProjectsBtn');
const extraCards = $$('.extra-card'); // cards that are initially hidden by CSS (you can hide via .extra-card { display: none } in CSS)

if (toggleBtn) {
    // ensure extra cards start hidden (in case CSS missing)
    extraCards.forEach(c => c.style.display = 'none');

    toggleBtn.addEventListener('click', () => {
        const hidden = extraCards.some(c => c.style.display === 'none' || getComputedStyle(c).display === 'none');
        if (hidden) {
            // show them and scroll into view
            extraCards.forEach(c => c.style.display = '');
            toggleBtn.textContent = 'Show Less Projects';
            // smooth scroll to first previously-hidden card
            const first = extraCards[0];
            if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            // hide them again
            extraCards.forEach(c => c.style.display = 'none');
            toggleBtn.textContent = 'Show More Projects';
            // scroll back to projects container top
            const container = document.getElementById('projectsContainer');
            if (container) container.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

// ---------------------------
// Accessibility small improvement: close mobile menu on ESC
// ---------------------------
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('show')) {
        navLinks.classList.remove('show');
    }
});
