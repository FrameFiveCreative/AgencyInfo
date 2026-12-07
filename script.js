// Add the shared agency inbox here when it is available.
const TEAM_EMAIL = "framefivecreative@gmail.com";

const emailTarget = document.querySelector("#team-email");
if (emailTarget && TEAM_EMAIL.trim()) {
  const emailLink = document.createElement("a");
  emailLink.href = `mailto:${TEAM_EMAIL.trim()}`;
  emailLink.textContent = TEAM_EMAIL.trim();
  emailTarget.replaceChildren(emailLink);
}

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    primaryNav.classList.toggle("is-open", !isExpanded);
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      primaryNav.classList.remove("is-open");
    }
  });
}
