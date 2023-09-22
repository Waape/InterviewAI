import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://interviews.waape.io",
      lastModified: new Date(),
    },
    {
      url: "https://interviews.waape.io/demo",
      lastModified: new Date(),
    },
  ];
}
