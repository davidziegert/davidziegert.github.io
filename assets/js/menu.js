function openMenu() {
  const menu = document.getElementById("menu");
  const hamburger = document.getElementById("hamburger");

  menu.classList.toggle("open");
  if (hamburger.classList.contains("fa-bars")) {
    hamburger.classList.replace("fa-bars", "fa-bars-staggered");
  } else {
    hamburger.classList.replace("fa-bars-staggered", "fa-bars");
  }
}
