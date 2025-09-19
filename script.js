// Menu mobile
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("active"));
  document.querySelectorAll("#nav-links a").forEach((a) => a.addEventListener("click", () => navLinks.classList.remove("active")));
}
// Scroll suave
document.querySelectorAll("a[href^='#']").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const id = this.getAttribute("href").substring(1);
    const el = document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior: "smooth", block: "start" }); }
  });
});
// Ano no footer
const yearSpan = document.getElementById("year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();
// Formulário
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Mensagem enviada! Obrigado pelo contato.");
    contactForm.reset();
  });
}


// Navbar escurece somente ao rolar
const navbar = document.querySelector('.navbar');
const onScrollNav = () => {
  if (!navbar) return;
  if (window.scrollY > 10) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
};
onScrollNav();
window.addEventListener('scroll', onScrollNav);


// ===== Navbar scroll background =====
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});
