import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/shared/primitives";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="flex flex-col items-start py-28 sm:py-40">
      <p className="text-accent font-mono text-sm">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-5xl">This page does not exist.</h1>
      <p className="text-muted mt-4 max-w-lg">
        The link may be out of date, or the page may have moved. The projects are a good place to start.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">Go home</ButtonLink>
        <ButtonLink href="/projects" variant="secondary">
          View projects
        </ButtonLink>
      </div>
    </Container>
  );
}
