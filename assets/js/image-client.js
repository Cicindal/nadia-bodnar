(function () {
  function findImageVariants(source) {
    const library = window.NADIA_IMAGE_VARIANTS || {};
    if (library[source]) return library[source];
    try {
      const base = new URL(".", document.baseURI);
      const path = decodeURI(new URL(source, base).pathname.slice(base.pathname.length));
      return library[path];
    } catch (error) {
      return null;
    }
  }

  function applyResponsiveImage(image, source, options = {}) {
    const record = findImageVariants(source);
    image.decoding = "async";
    image.loading = options.loading || "lazy";
    image.dataset.originalSrc = source;
    if (record) {
      image.width = record.width;
      image.height = record.height;
      image.sizes = options.sizes || "(max-width: 760px) calc(100vw - 32px), 640px";
      image.srcset = record.variants.map((item) => `${item.src} ${item.width}w`).join(", ");
    }
    image.src = source;
  }

  window.applyResponsiveImage = applyResponsiveImage;
})();
