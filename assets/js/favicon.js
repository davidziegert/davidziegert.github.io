const fav1 = document.getElementById("favicon-1");
const fav2 = document.getElementById("favicon-2");

const darkMode = window.matchMedia("(prefers-color-scheme: dark)");

function updateFavicon() {
  fav1.href = darkMode.matches ? "../assets/images/dark.svg" : "../assets/images/light.svg";
  fav2.href = darkMode.matches ? "../assets/images/dark.svg" : "../assets/images/light.svg";
}

updateFavicon();

darkMode.addEventListener("change", updateFavicon);
