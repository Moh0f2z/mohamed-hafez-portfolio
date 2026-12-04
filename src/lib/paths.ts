/** Base-aware links keep the site portable between local development and GitHub Pages. */
export const basePath = import.meta.env.BASE_URL;

export function withBase(path = "") {
  return `${basePath}${path.replace(/^\/+/, "")}`;
}

export const homeHref = withBase();
export const methodologyHref = withBase("recon-methodology/");
