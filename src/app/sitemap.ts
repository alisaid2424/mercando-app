import type { MetadataRoute } from "next";
import { DOMAIN, Pages } from "@/constants/enums";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    Pages.SHOP,
    Pages.ABOUT,
    Pages.CONTACT,
    Pages.FAVORITES,
  ];

  return staticRoutes.map((route) => ({
    url: `${DOMAIN}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));
}
