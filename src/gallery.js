export function mountGallery() {
  const viewer = document.querySelector("#viewer");
  if (!viewer || typeof viewer.showModal !== "function") return;

  const shots = [...document.querySelectorAll("[data-shot]")];
  const image = viewer.querySelector("img");
  const caption = viewer.querySelector("#viewer-caption");
  if (!shots.length || !image || !caption) return;

  let index = 0;

  function show(next) {
    index = (next + shots.length) % shots.length;
    const shot = shots[index];
    const source = shot.querySelector("img");
    const figure = shot.closest("figure");
    const text = figure?.querySelector("figcaption");
    image.src = source?.currentSrc || source?.src || shot.href;
    image.alt = source?.alt || "";
    caption.textContent = text?.innerText?.trim() || "";
  }

  shots.forEach((shot, shotIndex) => {
    shot.addEventListener("click", (event) => {
      event.preventDefault();
      show(shotIndex);
      viewer.showModal();
    });
  });

  viewer.querySelector("[data-prev]")?.addEventListener("click", () => show(index - 1));
  viewer.querySelector("[data-next]")?.addEventListener("click", () => show(index + 1));
  viewer.querySelector("[data-close]")?.addEventListener("click", () => viewer.close());

  viewer.addEventListener("click", (event) => {
    const rect = viewer.getBoundingClientRect();
    const inside =
      event.clientX >= rect.left &&
      event.clientX <= rect.right &&
      event.clientY >= rect.top &&
      event.clientY <= rect.bottom;
    if (!inside) viewer.close();
  });

  viewer.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      show(index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      show(index + 1);
    }
  });
}
