import { siteConfig } from "@/config/site";
import { OG_SIZE, renderOgImage } from "@/lib/seo/og";

export const alt = `${siteConfig.name}: Engineering Portfolio, AI and Software Engineering`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "AI and Software Engineering",
    title: siteConfig.headline,
    subtitle: "Engineering case studies in AI, backend and data systems. Open to fresher roles.",
  });
}
