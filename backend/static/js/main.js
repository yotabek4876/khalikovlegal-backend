const track = document.querySelector(".hero-track");
const slides = document.querySelectorAll(".hero-slide");

let index = 0;
const slideCount = slides.length;

// SOZLAMALAR
const pauseTime = 3000;      // HAR RASM 3 SONIYA QOTIB TURADI
const transitionTime = 400; // 0.4s — tez, “fuk” kelish effekti

// clone — cheksiz loop uchun
const firstClone = slides[0].cloneNode(true);
track.appendChild(firstClone);

function slideNext() {
  // 1️⃣ RASM QOTIB TURADI (3s)
  setTimeout(() => {
    index++;

    // 2️⃣ TEZ O‘TISH
    track.style.transition = `transform ${transitionTime}ms ease`;
    track.style.transform = `translateX(-${index * 100}vw)`;

    // 3️⃣ OXIRIDA YASHIRIN RESET
    if (index === slideCount) {
      setTimeout(() => {
        track.style.transition = "none";
        track.style.transform = "translateX(0)";
        index = 0;
      }, transitionTime);
    }

    // 4️⃣ KEYINGI SLIDE’NI CHAQIR
    slideNext();

  }, pauseTime);
}

// BOSHLASH
slideNext();


document.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("servicesTrack");
  if (!track) return;

  const cards = track.querySelectorAll(".service-card");
  const visible = 3;
  const pause = 3000;
  let index = 0;

  function slideServices() {
    const cardWidth = cards[0].offsetWidth + 28;
    track.style.transform = `translateX(-${index * cardWidth}px)`;

    index += visible;
    if (index >= cards.length) index = 0;
  }

  setInterval(slideServices, pause);
});


const toggle = document.querySelector(".nav-toggle");
const mobileNav = document.querySelector(".mobile-nav");

toggle.addEventListener("click", () => {
  mobileNav.classList.toggle("active");
});

document.querySelectorAll(".mobile-nav a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("active");
  });
});
