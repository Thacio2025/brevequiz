import type { MetadataRoute } from "next";

const SITE = "https://brevequiz.netlify.app";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/quiz", "/acidia"].map((caminho) => ({ url: `${SITE}${caminho}` }));
}
