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

// Starts a page's effects when you swipe to it, and resets them when you leave
const pageObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle("visible", entry.intersectionRatio >= 0.6);
  });
}, { root: document.querySelector(".scroller"), threshold: [0, 0.6] });

document.querySelectorAll(".page").forEach((page) => pageObserver.observe(page));