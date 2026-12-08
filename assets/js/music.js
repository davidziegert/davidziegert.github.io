document.addEventListener("DOMContentLoaded", () => {
  const menu = document.getElementById("music");
  const items = Array.from(document.querySelectorAll(".video-item"));

  if (!menu) return;

  menu.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;

    menu.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const tag = btn.dataset.tag;

    items.forEach((item) => {
      const match = tag === "All" || item.dataset.tag === tag;
      item.classList.toggle("hidden", !match);
    });
  });
});
