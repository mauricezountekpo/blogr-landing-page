const body = document.body;
const burger = document.querySelector(".top-bar__burger");
const burgerIcon = document.querySelector(".top-bar__burger-icon");
const menuPanel = document.querySelector(".menu-panel");
const groups = document.querySelectorAll(".main-nav__group");
const links = document.querySelectorAll(
  ".submenu__link, .account-links__login, .account-links__sign-up"
);

function openMenu() {
  body.classList.add("page--menu-open");
  menuPanel.classList.add("menu-panel--open");
  burgerIcon.src = "./assets/images/icon-close.svg";
}

function closeMenu() {
  body.classList.remove("page--menu-open");
  menuPanel.classList.remove("menu-panel--open");
  burgerIcon.src = "./assets/images/icon-hamburger.svg";
}

function closeSubmenus() {
  groups.forEach((group) => {
    group.classList.remove("main-nav__group--open");
  });
}

burger.addEventListener("click", () => {
  if (menuPanel.classList.contains("menu-panel--open")) {
    closeMenu();
  } else {
    openMenu();
  }
});

groups.forEach((group) => {
  const button = group.querySelector(".main-nav__toggle");

  button.addEventListener("click", () => {
    const isOpen = group.classList.contains("main-nav__group--open");
    closeSubmenus();
    if (!isOpen) {
      group.classList.add("main-nav__group--open");
    }
  });
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    closeSubmenus();
    closeMenu();
  });
});

document.addEventListener("click", (e) => {
  if (!menuPanel.contains(e.target) && !burger.contains(e.target)) {
    closeSubmenus();
    closeMenu();
  }
});
