export function productImage(image, name = "") {
  if (image && image !== "/default-product.png") return image;
  const n = String(name).toLowerCase();
  if (n.includes("robusta")) return "/deli/robusta-photo.webp";
  if (n.includes("arabica")) return "/deli/arabica-photo.webp";
  if (n.includes("phin")) return "/deli/phin-photo.webp";
  if (n.includes("hòa tan") || n.includes("hoa tan") || n.includes("3in1") || n.includes("3 in 1")) return "/deli/instant-photo.webp";
  return "/deli/arabica-photo.webp";
}

export function productImageError(e, name) {
  const fallback = productImage(null, name);
  if (e.currentTarget.getAttribute("src") !== fallback) {
    e.currentTarget.src = fallback;
  }
}
