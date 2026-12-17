import { siteData } from "../data/siteData.js";
import { resolveRoute } from "./routes.js";
export const siteOrigin = "https://sai-praneeth-portfolio.netlify.app";
export const pagePaths = [
  "/",
  "/projects",
  "/about",
  ...siteData.projects.map((project) => `/projects/${project.slug}`),
];
export function getMetadata(pathname) {
  const route = resolveRoute(pathname);
  const defaults = {
    title: "Sai Praneeth | Data Analytics & Engineering",
    description:
      "Sai Praneeth Kathi Moksha Gnana builds with SQL, Python, dbt, Databricks, Snowflake, BigQuery, Tableau, and Azure. Explore CDC, retail forecasting, and human-reviewed AI.",
    image: siteOrigin + siteData.profileImage,
    url: siteOrigin + (pathname.replace(/\/+$/, "") || "/"),
    type: "website",
  };
  if (route.type === "project")
    return {
      ...defaults,
      title: `${route.project.shortTitle} | Sai Praneeth`,
      description: route.project.impact,
      image: route.project.image
        ? siteOrigin + route.project.image
        : defaults.image,
      type: "article",
    };
  if (route.type === "projects")
    return {
      ...defaults,
      title: "Projects | Sai Praneeth",
      description:
        "Seven case studies in change data capture, retail forecasting, human-reviewed AI, forensic testing, Tableau storytelling, agentic planning, and marketing analytics.",
      image:
        siteOrigin +
        siteData.projects.find((project) => project.slug === "retailiq").image,
    };
  if (route.type === "about")
    return {
      ...defaults,
      title: "About & Experience | Sai Praneeth",
      description:
        "Sai Praneeth's experience in retail analytics, consulting, behavioral research, AI teaching, and Azure development for a Microsoft-sponsored UMD Smith capstone.",
    };
  if (route.type === "not-found")
    return {
      ...defaults,
      title: "Page not found | Sai Praneeth",
      noindex: true,
    };
  return defaults;
}
