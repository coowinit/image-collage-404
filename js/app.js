/* Image Collage 404 v1.0.0 */
(() => {
  "use strict";

  const TILE_COUNT = 52;

  const collage = document.querySelector(".collage-404");
  const collageImages = document.getElementById("collage");
  const projects = Array.isArray(window.COLLAGE_PROJECTS)
    ? window.COLLAGE_PROJECTS.filter((item) => item && item.image)
    : [];

  if (!collage || !collageImages || projects.length === 0) {
    return;
  }

  function seededRandom(index, salt = 0) {
    const value = Math.sin((index + 1) * 12.9898 + salt * 78.233) * 43758.5453;
    return value - Math.floor(value);
  }

  function gcd(a, b) {
    while (b) [a, b] = [b, a % b];
    return a;
  }

  function buildProjectOrder() {
    /*
     * 页面固定 52 个槽位。
     * - 13 张：每张大约重复 4 次
     * - 26 张：每张大约重复 2 次
     * - 52 张：每张 1 次
     * - 其他数量：自动循环复用
     *
     * 为了避免出现严格的 01→13、01→13、01→13 的整组复制感，
     * 这里先生成一个“可复用序列”，再填充到 52 个位置。
     */
    const usableCount = Math.min(projects.length, TILE_COUNT);
    const base = projects.slice(0, usableCount);

    if (usableCount === TILE_COUNT) {
      return base;
    }

    let step = Math.max(1, Math.floor(usableCount / 2) + 1);
    while (step < usableCount && gcd(step, usableCount) !== 1) {
      step += 1;
    }
    if (step >= usableCount) {
      step = 1;
    }

    const ordered = [];
    for (let i = 0; i < TILE_COUNT; i += 1) {
      const index = (i * step) % usableCount;
      ordered.push(base[index]);
    }
    return ordered;
  }

  function render404() {
    collage.classList.remove("is-ready");
    collageImages.replaceChildren();

    const tileProjects = buildProjectOrder();
    const fragment = document.createDocumentFragment();
    let loadedCount = 0;

    for (let index = 0; index < TILE_COUNT; index += 1) {
      const project = tileProjects[index];
      const link = document.createElement("a");
      const img = document.createElement("img");

      const scale = 0.95 + seededRandom(index, tileProjects.length) * 0.05;
      const depth = 28 + seededRandom(index, tileProjects.length + 9) * 72;
      const baseTransform = `scale(${scale.toFixed(3)})`;

      link.href = project.url || "#";
      link.title = project.title || `项目 ${index + 1}`;
      link.setAttribute(
        "aria-label",
        `${project.title || `项目 ${index + 1}`}，打开对应页面`
      );

      link.style.transform = `${baseTransform} translateZ(${depth.toFixed(0)}px)`;

      img.src = project.image;
      img.alt = project.title || "";
      img.loading = "eager";
      img.decoding = "async";

      const reveal = () => {
        if (link.dataset.revealed === "1") return;
        link.dataset.revealed = "1";

        loadedCount += 1;

        requestAnimationFrame(() => {
          link.classList.add("loaded");
          link.style.transform = baseTransform;

          window.setTimeout(() => {
            link.classList.add("introduced");
          }, 700);
        });

        if (loadedCount === TILE_COUNT) {
          window.setTimeout(() => {
            collage.classList.add("is-ready");
          }, 280);
        }
      };

      img.addEventListener("load", reveal, { once: true });
      img.addEventListener("error", reveal, { once: true });

      link.appendChild(img);
      fragment.appendChild(link);

      if (img.complete) {
        window.setTimeout(reveal, 0);
      }
    }

    collageImages.appendChild(fragment);
  }

  render404();
})();
