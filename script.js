// Configure aqui o e-mail que receberá os contactos do site.
const CONTACT_EMAIL = "SEU_EMAIL@EXEMPLO.COM";
const toggle = document.querySelector(".toggle");
const nav = document.querySelector(".header nav");
const views = [...document.querySelectorAll("[data-page]")];
const viewLinks = [...document.querySelectorAll("[data-view]")];

function showView(name) {
  const target = views.find(view => view.dataset.page === name) || views[0];
  views.forEach(view => view.classList.toggle("active", view === target));
  viewLinks.forEach(link => {
    const selected = link.dataset.view === target.dataset.page;
    if (link.closest("nav")) {
      link.classList.toggle("active", selected);
      if (selected) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  });
  nav?.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
  if (location.hash !== `#${target.dataset.page}`) history.replaceState(null, "", `#${target.dataset.page}`);
}

viewLinks.forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  showView(link.dataset.view);
}));

toggle?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

const initialView = location.hash.replace("#", "");
showView(views.some(view => view.dataset.page === initialView) ? initialView : "home");
document.querySelector("#contactForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const d = new FormData(e.currentTarget);
  if (CONTACT_EMAIL === "SEU_EMAIL@EXEMPLO.COM") {
    alert("Configure o e-mail de destino no ficheiro script.js antes de publicar.");
    return;
  }
  const subject = encodeURIComponent("Novo contacto pelo site MARKETERIZZE");
  const body = encodeURIComponent(`Nome: ${d.get("nome")}\nEmpresa: ${d.get("empresa")}\nE-mail: ${d.get("email")}\nServiço: ${d.get("servico")}\n\nMensagem:\n${d.get("mensagem")}`);
  location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
