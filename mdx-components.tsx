import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { CodeBlock } from "@/components/blog/copy-button";

/** Global MDX element mapping (required by @next/mdx in the App Router). */
const components: MDXComponents = {
  pre: (props) => <CodeBlock {...props} />,
  a: ({ href = "", children, ...rest }) => {
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} {...rest}>
          {children}
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
