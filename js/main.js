// Objet contenant les différentes routes
const routes = {
  404: { path: "page/404.html", title: "Gabin Tas | Page introuvable" },
  "/home": {
    path: "page/home.html",
    title: "Gabin Tas | Développeur Web et Web Mobile",
  },
  "/journey": { path: "page/journey.html", title: "Gabin Tas | Parcours" },
  "/project": { path: "page/project.html", title: "Gabin Tas | Projets" },
};

// Fonction qui gère les différentes location des pages HTML en fonction des URL
const handleLocation = async (event) => {
  // Arrivée sans "#" : on affiche l'accueil en changeant l'adresse SANS déclencher
  // "hashchange" (sinon la fonction se relancerait avec un event et volerait le focus).
  if (window.location.hash === "") {
    history.replaceState(null, "", "#/home");
  }
  const key = window.location.hash.replace("#", "");
  document.querySelectorAll(".menu a").forEach((lien) => {
    if (lien.getAttribute("href") === "#" + key) {
      lien.setAttribute("aria-current", "page");
    } else {
      lien.removeAttribute("aria-current");
    }
  });
  const route = routes[key] || routes[404];
  const html = await fetch(route.path).then((data) => data.text());
  const routeTitle = route.title;
  document.title = routeTitle;
  document.getElementById("main-page").innerHTML = html;
  const ageElement = document.getElementById("age");
  if (ageElement) {
    ageElement.textContent = calculAge("2004-03-31");
  }
  if (event) {
    document.getElementById("main-page").focus();
  }
};

window.addEventListener("hashchange", handleLocation);
handleLocation();

// Lien CONTACT : on défile jusqu'au footer sans toucher au hash,
// pour que le routeur ne le prenne pas pour une page.
document
  .querySelector('a[href="#contact"]')
  .addEventListener("click", (event) => {
    event.preventDefault();
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  });

// Mode sombre : le slider ajoute/retire la classe dark-mode sur <body>
// et le choix est mémorisé dans le navigateur (localStorage).
const themeSwitch = document.getElementById("theme-switch");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeSwitch.checked = true;
}

themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark-mode", themeSwitch.checked);
  localStorage.setItem("theme", themeSwitch.checked ? "dark" : "light");
});

// Lien d'évitement : on donne le focus au contenu principal sans toucher au hash,
// sinon le routeur croirait qu'on demande une page "main-page".
document.querySelector(".skip").addEventListener("click", (event) => {
  event.preventDefault();
  document.getElementById("main-page").focus();
});
