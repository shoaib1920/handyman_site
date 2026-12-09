import type { MetadataRoute } from "next";
import { business } from "@/config/business";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/work", "/pricing", "/areas", "/contact", "/privacy"].map((p) => ({ url: business.siteUrl + p, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 }));
}
