const galleryLabels = {
  floral: "florale",
  portraits: "portrait",
  paysages: "paysage",
  city: "vie citadine"
};

function buildArtworkMetaMarkup(record) {
  return window.buildArtworkMeta(record, { tagName: "figcaption" });
}

document.querySelectorAll("[data-gallery-wall]").forEach((node) => {
  const theme = node.getAttribute("data-gallery-wall");
  const images = window.GALLERY_WALL_DATA?.[theme] || [];
  const label = galleryLabels[theme] || "oeuvre";
  const fragment = document.createDocumentFragment();

  images.forEach((entry, index) => {
    const record = window.getArtworkRecord ? window.getArtworkRecord(entry) : { src: entry };
    const figure = document.createElement("figure");
    figure.className = "wall-item";

    const media = document.createElement("button");
    media.type = "button";
    media.className = "wall-item-media artwork-trigger";
    media.setAttribute("aria-haspopup", "dialog");

    const image = document.createElement("img");
    image.alt = record.alt || record.title || `Oeuvre ${label} ${index + 1} de Nadia BODNAR`;
    image.loading = "lazy";
    image.decoding = "async";
    if (window.applyResponsiveImage) {
      window.applyResponsiveImage(image, encodeURI(record.src), {
        sizes: theme === "latest"
          ? "(max-width: 760px) calc(100vw - 32px), 360px"
          : "(max-width: 760px) calc((100vw - 70px) / 3), (max-width: 1080px) 22vw, 200px",
      });
    } else {
      image.src = encodeURI(record.src);
    }

    if (record.imageWidth && record.imageHeight) {
      image.width = record.imageWidth;
      image.height = record.imageHeight;
    }

    media.appendChild(image);
    figure.appendChild(media);

    const meta = buildArtworkMetaMarkup(record);
    if (meta) {
      figure.appendChild(meta);
    }

    fragment.appendChild(figure);
  });

  node.replaceChildren(fragment);
});

document.querySelectorAll("[data-gallery-count]").forEach((node) => {
  const theme = node.getAttribute("data-gallery-count");
  const images = window.GALLERY_WALL_DATA?.[theme] || [];
  node.textContent = String(images.length);
});
