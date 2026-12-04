// 1. Mobile menu
const burger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
navLinks
  .querySelectorAll("a")
  .forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open")),
  );

// 2. Add to cart (with live counter on the cart icon)
const cartCount = document.querySelector(".cart-count");
let count = 0;
document.querySelectorAll(".btn-add").forEach((btn) => {
  const original = btn.textContent;
  btn.addEventListener("click", () => {
    count++;
    cartCount.textContent = count;
    cartCount.classList.add("show");
    btn.textContent = "✓ Added";
    btn.classList.add("done");
    setTimeout(() => {
      btn.textContent = original;
      btn.classList.remove("done");
    }, 1400);
  });
});

// 3. Coffee menu
const COFFEE_ITEMS = [
  {
    title: "Espresso",
    description: "Rich, bold, and intense. A pure shot of coffee perfection.",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400&q=80",
  },
  {
    title: "Cappuccino",
    description: "Espresso with steamed milk foam. Smooth and creamy.",
    image:
      "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&q=80",
  },
  {
    title: "Latte",
    description: "Espresso with silky milk. A smooth, comforting classic.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
  },
  {
    title: "Americano",
    description: "Espresso with hot water. Bold, clean, and refreshing.",
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=400&q=80",
  },
  {
    title: "Mocha",
    description:
      "Espresso with chocolate and steamed milk. A sweet indulgence.",
    image:
      "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=400&q=80",
  },
  {
    title: "Macchiato",
    description:
      "Espresso with a dash of foamed milk. Bold with a soft finish.",
    image:
      "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&q=80",
  },
  {
    title: "Flat White",
    description: "Espresso with velvety steamed milk. Smooth and balanced.",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=400&q=80",
  },
  {
    title: "Cold Brew",
    description: "Slow-steeped for hours. Smooth, refreshing, and bold.",
    image:
      "https://images.unsplash.com/photo-1499961024600-ad094db305cc?w=400&q=80",
  },
];
const FALLBACK =
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80";

const truncate = (t, n) => (t.length <= n ? t : t.slice(0, n).trim() + "…");

function renderMenu() {
  document.getElementById("menuApiGrid").innerHTML = COFFEE_ITEMS.map(
    (i) => `
    <article class="menu-card">
      <div class="menu-card-img">
        <img src="${i.image}" alt="${i.title}" loading="lazy"
             onerror="this.onerror=null;this.src='${FALLBACK}'">
      </div>
      <h3>${i.title}</h3>
      <p>${truncate(i.description, 90)}</p>
    </article>`,
  ).join("");
}
document.addEventListener("DOMContentLoaded", renderMenu);

// 4. Newsletter (inline message instead of alert)
const form = document.querySelector(".newsletter-form");
const msg = document.querySelector(".form-msg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.querySelector("input").value.trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  msg.className = "form-msg " + (ok ? "ok" : "err");
  msg.textContent = ok
    ? "Thanks for subscribing!"
    : "Please enter a valid email address.";
  if (ok) form.reset();
});
