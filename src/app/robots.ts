import type { MetadataRoute } from "next";
import { DOMAIN } from "@/constants/enums";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/api/", "/sign-in/"],
    },
    sitemap: `${DOMAIN}/sitemap.xml`,
  };
}
