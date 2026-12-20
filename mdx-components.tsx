import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => <h2 className="mt-12 mb-5 text-3xl tracking-tight first:mt-0 sm:text-4xl" {...props} />,
  p: (props) => <p className="mt-4 text-lg leading-relaxed text-muted" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
