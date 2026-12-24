import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/profile";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

const routes = [
  "/",
  "/about/",
  "/experience/",
  "/projects/",
  "/certifications/",
  "/contact/",
  ...projects.filter((project) => project.caseStudy).map((project) => `/projects/${project.slug}/`)
];
const lastModified = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified
  }));
}
