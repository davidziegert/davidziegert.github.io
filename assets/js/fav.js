const favicon = document.getElementById("favicon");

const darkMode = window.matchMedia("(prefers-color-scheme: dark)");

function updateFavicon() {
  favicon.href = darkMode.matches ? "./assets/images/dark.svg" : "./assets/images/light.svg";
}

updateFavicon();

darkMode.addEventListener("change", updateFavicon);
