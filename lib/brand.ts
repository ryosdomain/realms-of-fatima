export const DEFAULT_BRAND = { brand: "#183a31", accent: "#a45134" };

export const isHex = (value: string) => /^#[0-9a-fA-F]{6}$/.test(value);

// white text or dark text, whichever reads better on this color
export function readableOn(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > 0.179 ? "#14201c" : "#ffffff";
}