// ---------- Falling confetti ----------
const colors = ["#ff4d6d", "#ffd60a", "#4cc9f0", "#80ed99", "#c77dff", "#ff9f1c"];
const count = 100; // more = denser confetti

for (let i = 0; i < count; i++) {
  const piece = document.createElement("div");
  piece.className = "confetti";
  piece.style.left = Math.random() * 100 + "vw";
  piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
  piece.style.width = 6 + Math.random() * 6 + "px";
  piece.style.height = 10 + Math.random() * 8 + "px";
  piece.style.animationDuration = 4 + Math.random() * 5 + "s";   // fall speed
  piece.style.animationDelay = -Math.random() * 9 + "s";         // starts mid-fall so the screen is already full
  piece.style.setProperty("--drift", (Math.random() * 200 - 100) + "px");
  document.body.appendChild(piece);
}

// ---------- Page dots + page effects ----------
const scroller = document.querySelector(".scroller");
const pages = [...document.querySelectorAll(".page")];

const dotsWrap = document.createElement("nav");
dotsWrap.className = "page-dots";
pages.forEach((page, i) => {
  const dot = document.createElement("button");
  dot.className = "dot";
  dot.setAttribute("aria-label", "Go to page " + (i + 1));
  dot.addEventListener("click", () => page.scrollIntoView({ behavior: "smooth" }));
  dotsWrap.appendChild(dot);
});
document.body.appendChild(dotsWrap);
const dots = [...dotsWrap.children];

// Starts a page's effects when you swipe to it, and resets them when you leave
const pageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    const onScreen = entry.intersectionRatio >= 0.6;
    entry.target.classList.toggle("visible", onScreen);
    if (onScreen) {
      const index = pages.indexOf(entry.target);
      dots.forEach((dot, j) => dot.classList.toggle("active", j === index));
    }
  });
}, { root: scroller, threshold: [0, 0.6] });

pages.forEach((page) => pageObserver.observe(page));

// ---------- Tap to open + music ----------
const cover = document.getElementById("cover");
const music = document.getElementById("music");
const muteBtn = document.getElementById("mute");

cover.addEventListener("click", () => {
  cover.classList.add("opened");
  setTimeout(() => cover.remove(), 900);

  music.play().catch(() => {});   // iPhones only allow music after a tap
  muteBtn.hidden = false;

  // replay Page 1's effects now that the cover is gone
  const first = pages[0];
  first.classList.remove("visible");
  void first.offsetWidth;
  first.classList.add("visible");
});

muteBtn.addEventListener("click", () => {
  music.muted = !music.muted;
  muteBtn.textContent = music.muted ? "🔇" : "🔊";
});

// ---------- Blow out the candles ----------
const cake = document.querySelector(".cake");
const cakeWrap = document.querySelector(".cake-wrap");
const CAKE_OUT_IMAGE = "";   // optional: e.g. "images/cake-out.png" for a no-candles version
let blownOut = false;

cake.addEventListener("click", () => {
  if (blownOut) return;
  blownOut = true;

  if (CAKE_OUT_IMAGE) cake.src = CAKE_OUT_IMAGE;
  cakeWrap.classList.add("blown");

  const wish = document.createElement("div");
  wish.className = "wish";
  wish.textContent = "Make a wish! ⁶🤷⁷";
  cakeWrap.appendChild(wish);

  const box = cake.getBoundingClientRect();
  burst(box.left + box.width / 2, box.top + box.height / 3);
});

function burst(x, y) {
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("div");
    piece.className = "burst-piece";
    piece.style.left = x + "px";
    piece.style.top = y + "px";
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const distance = 80 + Math.random() * 140;
    piece.style.setProperty("--dx", Math.cos(angle) * distance + "px");
    piece.style.setProperty("--dy", Math.sin(angle) * distance + "px");
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1300);
  }
}

// ---------- Final page: random collage tilt, size and timing ----------
document.querySelectorAll(".collage").forEach((row) => {
  [...row.children].forEach((img, i) => {
    img.style.setProperty("--i", i);                                          // pop-in order
    img.style.setProperty("--r", (Math.random() * 20 - 10).toFixed(1) + "deg"); // tilt -10° to 10°
    img.style.setProperty("--s", (0.85 + Math.random() * 0.35).toFixed(2));     // size 85%–120%
  });
});
