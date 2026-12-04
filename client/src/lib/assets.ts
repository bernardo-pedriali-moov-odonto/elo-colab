export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/+$/, "");

export function assetUrl(path: string): string {
  const normalized = path.replace(/^\/+/, "");
  return `${import.meta.env.BASE_URL}${normalized}`;
}
