import type { MDXComponents } from "mdx/types";
import Image from "next/image";
import Link from "next/link";

import { CodeBlock } from "@/components/mdx/code-block";

export const mdxComponents: MDXComponents = {
  pre: CodeBlock,
  table: ({ children, ...props }) => (
    <div className="table-wrap">
      <table {...props}>{children}</table>
    </div>
  ),
  a: ({ href = "", children, ...props }) => {
    // Static lab files live in /public and must not go through client-side
    // routing, so open them with a plain anchor.
    const isStaticFile = /\.(txt|pkt|png|pdf)$/i.test(href);

    if (href.startsWith("http") || isStaticFile) {
      return (
        <a href={href} target="_blank" rel="noreferrer" {...props}>
          {children}
        </a>
      );
    }

    return <Link href={href}>{children}</Link>;
  },
  img: ({ src, alt }) => (
    <Image
      src={typeof src === "string" ? src : ""}
      alt={typeof alt === "string" ? alt : ""}
      width={1600}
      height={790}
      sizes="(min-width: 1024px) 820px, 100vw"
      className="h-auto w-full"
    />
  ),
};
