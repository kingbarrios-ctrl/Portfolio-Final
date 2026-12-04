const root = document.documentElement;
const themeBtn = document.getElementById("theme");

/* Theme: saved choice first, then the device setting. */
function currentTheme() {
  return root.getAttribute("data-theme") ||
    (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
}
function syncButton() {
  const dark = currentTheme() === "dark";
  themeBtn.setAttribute("aria-pressed", String(dark));
  themeBtn.textContent = dark ? "Light mode" : "Dark mode";
}
themeBtn.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
  syncButton();
});
syncButton();

/* Footer year and skill counter. */
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("lang-count").textContent = document.querySelectorAll(".skill").length;

/* Copy email. */
const status = document.getElementById("status");
document.getElementById("copy-email").addEventListener("click", async (e) => {
  const btn = e.currentTarget;
  const email = document.getElementById("email").textContent.trim();
  try {
    await navigator.clipboard.writeText(email);
    btn.textContent = "Copied";
  } catch (err) {
    btn.textContent = "Press Ctrl+C after selecting";
  }
  setTimeout(() => (btn.textContent = "Copy email"), 2000);
});

/* Contact form: opens the visitor's email app with the message filled in.
   (A static page has no server, so it can't send email by itself.) */
document.getElementById("contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`;
  const to = document.getElementById("email").textContent.trim();
  location.href = `mailto:${to}?subject=${encodeURIComponent("Portfolio message from " + f.get("name"))}&body=${encodeURIComponent(body)}`;
  status.textContent = "Opening your email app. If nothing opens, use the email address above.";
});

/* Highlight the nav link for the section in view. */
const links = [...document.querySelectorAll("nav a")];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      links.forEach((a) => a.removeAttribute("aria-current"));
      const a = links.find((l) => l.getAttribute("href") === "#" + en.target.id);
      if (a) a.setAttribute("aria-current", "true");
    }
  });
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach((s) => spy.observe(s));

/* Gentle reveal on scroll (skipped automatically if motion is reduced). */
const reveal = new IntersectionObserver((entries, obs) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); obs.unobserve(en.target); } });
}, { threshold: 0.08 });
document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
