import type { MetadataRoute } from "next";
import { projects } from "./profile";
import { site } from "./seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.href },
    ...projects.map(({ id }) => ({ url: new URL(`/projects/${id}`, site).href })),
  ];
}
