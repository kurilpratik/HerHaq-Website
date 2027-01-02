import optimized from "../data/optimizedImages.json";

const CLOUDINARY_WIDTHS = [400, 800, 1200, 1600, 1920, 2560];

/**
 * Image attributes that let the browser download the size it needs instead of
 * the full original. Spread onto an <img>.
 *
 *   <img {...responsiveImage("/research/1.png", "360px")} alt="..." />
 *
 * `sizes` is how wide the image is drawn on the page. When object-fit: cover
 * crops it, give the width before cropping or it will look soft.
 *
 * Local files need a resized set from `npm run images`. Anything without one,
 * such as a photo added later, is served as the original.
 */
export function responsiveImage(src, sizes) {
  const local = optimized[src];
  if (local) {
    return {
      src: local.at(-1).src,
      srcset: local.map((v) => `${v.src} ${v.width}w`).join(", "),
      sizes,
    };
  }

  const match = src.match(
    /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?:[a-z]+_[^/]*,[^/]*\/)?(.+)$/,
  );
  if (match) {
    const at = (width) =>
      `${match[1]}f_auto,q_93,w_${width},c_limit/${match[2]}`;
    return {
      src: at(1600),
      srcset: CLOUDINARY_WIDTHS.map((w) => `${at(w)} ${w}w`).join(", "),
      sizes,
    };
  }

  return { src };
}
