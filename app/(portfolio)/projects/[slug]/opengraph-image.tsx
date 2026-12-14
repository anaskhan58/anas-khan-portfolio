import { getAllProjects, getProjectBySlug } from "@/lib/content/projects";
import { OG_SIZE, renderOgImage } from "@/lib/seo/og";

export const alt = "Project case study by Anas Khan";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return renderOgImage({
    eyebrow: project ? `Case study · ${project.categories[0]}` : "Case study",
    title: project?.title ?? "Project",
    subtitle: project?.tagline ?? "",
  });
}
