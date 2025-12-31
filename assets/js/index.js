// globel variables
var html = document.querySelector("html");
var isDark = html.classList.contains("dark");
var buttons = document.getElementsByClassName("portfolio-filter");
var cards = document.getElementsByClassName("portfolio-item");
var activeButton = buttons[0];
var sections = document.querySelectorAll("section[id]");
var navLinks = document.querySelectorAll(".nav-links a");
var header = document.getElementById("header");
var isOpened = false;
var body = document.querySelector("body");
var testimonialsCarousel = document.getElementById("testimonials-carousel");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var testimonialCards = document.querySelectorAll(".testimonial-card");
var currentSlide = 0;
var totalSlides = 4;

// upload theme from local storage
// adding defult font
body.classList.add("font-tajawal");

if (localStorage.getItem("theme") === "dark") {
  html.classList.add("dark");
  isDark = true;
} else {
  html.classList.remove("dark");
  isDark = false;
}

// load saved theme color
const savedColor = localStorage.getItem("theme-primary-color");
if (savedColor) {
  document.documentElement.style.setProperty("--color-primary", savedColor);
}

// theme onclick

document
  .getElementById("theme-toggle-button")
  .addEventListener("click", function () {
    isDark = !isDark;
    if (isDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
// navs&tabs

for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    var filter = this.getAttribute("data-filter");

    if (activeButton !== null) {
      activeButton.classList.remove(
        "bg-linear-to-r",
        "from-primary",
        "to-secondary",
        "text-white",
        "shadow-lg",
        "shadow-primary/50"
      );
    }

    this.classList.add(
      "bg-linear-to-r",
      "from-primary",
      "to-secondary",
      "text-white",
      "shadow-lg",
      "shadow-primary/50"
    );

    activeButton = this;

    for (var j = 0; j < cards.length; j++) {
      var category = cards[j].getAttribute("data-category");

      if (filter === "all" || category === filter) {
        cards[j].classList.remove("hidden");
      } else {
        cards[j].classList.add("hidden");
      }
    }
  });
}
// nav scroll active

window.addEventListener("scroll", function () {
  var currentSection = "";

  for (var i = 0; i < sections.length; i++) {
    var sectionTop = sections[i].offsetTop - header.offsetHeight;
    var sectionHeight = sections[i].offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = sections[i].getAttribute("id");
    }
  }

  for (var j = 0; j < navLinks.length; j++) {
    navLinks[j].style.backgroundImage = "linear-gradient(#6366f1, #6366f1)";
    navLinks[j].style.backgroundRepeat = "no-repeat";
    navLinks[j].style.backgroundSize = "0% 3px";
    navLinks[j].style.backgroundPosition = "0% 100%";
    navLinks[j].style.transition = "background-size 0.3s ease";

    if (navLinks[j].getAttribute("href") === "#" + currentSection) {
      navLinks[j].style.backgroundSize = "100% 3px";
      navLinks[j].style.backgroundPosition = "0% 100%";
      navLinks[j].style.paddingBottom = "5px ";
    }
  }
});

// styling setting

document
  .getElementById("settings-toggle")
  .addEventListener("click", function () {
    isOpened = !isOpened;
    var sideBar = document.getElementById("settings-sidebar");
    if (isOpened) {
      sideBar.classList.remove("translate-x-full");
      sideBar.removeAttribute("inert");
    } else {
      sideBar.classList.add("translate-x-full");
      sideBar.setAttribute("inert", "");
    }
  });

// adding alexandria font

document.querySelector(".font-option").addEventListener("click", function () {
  body.classList.remove("font-tajawal");
  body.classList.remove("font-cairo");
  body.classList.add("font-alexandria");
});
// adding tajawal font

document
  .querySelector('[data-font="tajawal"]')
  .addEventListener("click", function () {
    body.classList.add("font-tajawal");
    body.classList.remove("font-alexandria");
    body.classList.remove("font-cairo");
  });
// adding cairo font

document
  .querySelector('[data-font="cairo"]')
  .addEventListener("click", function () {
    body.classList.remove("font-tajawal");
    body.classList.add("font-cairo");
  });

// reset styling Btn

document
  .getElementById("reset-settings")
  .addEventListener("click", function () {
    body.classList.remove("font-cairo");
    body.classList.remove("font-alexandria");
  });

// populate theme colors grid
var themeColors = [
  "#7762F4",
  "#F25D56",
  "#0AA674",
  "#209BE5",
  "#F24054",
  "#EF750C",
];
var themeColorsGrid = document.getElementById("theme-colors-grid");

themeColors.forEach(function (color) {
  var colorDiv = document.createElement("div");

  colorDiv.className =
    "w-12 h-12 rounded-full cursor-pointer border-2 border-slate-200 dark:border-slate-600 hover:border-primary transition-all duration-300";

  colorDiv.style.backgroundColor = color;
  colorDiv.setAttribute("aria-label", `لون الثيم ${color}`);

  colorDiv.addEventListener("click", function () {
    document.documentElement.style.setProperty("--color-primary", color);
    localStorage.setItem("theme-primary-color", color);
    console.log("Selected theme color: " + color);
  });

  themeColorsGrid.appendChild(colorDiv);
});

// carousel

function updateCarousel() {
  var cardWidth = testimonialCards[0].offsetWidth;
  testimonialsCarousel.style.transform = `translateX(${
    currentSlide * cardWidth
  }px)`;
  indicators.forEach(function (ind, index) {
    if (index === currentSlide) {
      ind.classList.add("bg-accent");
      ind.classList.remove("bg-slate-400", "dark:bg-slate-600");
    } else {
      ind.classList.remove("bg-accent");
      ind.classList.add("bg-slate-400", "dark:bg-slate-600");
    }
  });
}

nextBtn.addEventListener("click", function () {
  currentSlide = (currentSlide + 1) % totalSlides;
  updateCarousel();
});

prevBtn.addEventListener("click", function () {
  currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
  updateCarousel();
});

indicators.forEach(function (ind, index) {
  ind.addEventListener("click", function () {
    currentSlide = index;
    updateCarousel();
  });
});

updateCarousel();
