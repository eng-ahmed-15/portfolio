const mobileMenuButton = document.getElementById("mobile-menu-button");
const mobileMenu = document.getElementById("mobile-menu");
const backToTop = document.getElementById("backToTop");
const scrollIndicator = document.getElementById("scrollIndicator");
const heroName = document.getElementById("heroName");
const headerName = document.getElementById("headerName");

/* -----------------------------
   Mobile hamburger menu (fixed)
   -----------------------------
   Original bug: clicking the hamburger icon (<i> inside the button)
   made the click bubble up to the document.body listener right after
   the menu was toggled open, and since e.target was the <i> element
   (not the button itself), the "outside click" check treated it as
   an outside click and immediately hid the menu again.
   Fix: stop the toggle click from bubbling, and use closest()/contains()
   checks so clicks on the icon are correctly recognized as clicks on
   the button. Also close the menu after a nav link is tapped, which is
   standard expected behavior for a mobile nav.
*/
mobileMenuButton.addEventListener("click", (e) => {
  e.stopPropagation();
  mobileMenu.classList.toggle("hidden");
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) mobileMenu.classList.add("hidden");
});

document.body.addEventListener("click", (e) => {
  if (!mobileMenu.contains(e.target) && !mobileMenuButton.contains(e.target)) {
    mobileMenu.classList.add("hidden");
  }
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
  });
});

window.addEventListener("scroll", () => {
  let rect = heroName.getBoundingClientRect();

  let isVisible = rect.top >= 0 && rect.bottom <= (window.innerHeight || document.documentElement.clientHeight);

  if (isVisible) {
    headerName.classList.add("hidden");
  } else {
    headerName.classList.remove("hidden");
  }

  let scrolled =
    (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) *
    100;
  scrollIndicator.style.width = scrolled + "%";

  backToTop.style.opacity = window.scrollY > 350 ? 1 : 0;
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// -----------------------------
//  Scroll Reveal Animations
// -----------------------------
const sectionEls = document.querySelectorAll(".section-animate");
const cardEls = document.querySelectorAll(".card-animate");

const observerOptions = {
  threshold: 0.2
};

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");

      revealObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

sectionEls.forEach((sec) => revealObserver.observe(sec));

cardEls.forEach((card, index) => {

  card.style.transitionDelay = (index * 0.07) + "s";
  revealObserver.observe(card);
});
