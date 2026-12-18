import ReactMarkdown from "react-markdown";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import { site } from "@/lib/site";

/**
 * Release notes are remote Markdown, so they are sanitized before rendering.
 * Relative repository links are resolved to GitHub instead of the current page.
 */
function resolveUrl(url: string) {
  if (/^(https?:|mailto:|#)/i.test(url)) return url;
  return `${site.github.url}/blob/${site.github.branch}/${url.replace(/^\.?\//, "")}`;
}

export function ReleaseNotes({ markdown }: { markdown: string }) {
  return (
    <div className="release-notes">
      <ReactMarkdown
        components={{
          pre: ({ node: _node, ...props }) => <pre tabIndex={0} {...props} />,
          a: ({ node: _node, href, children, ...props }) => {
            const external = Boolean(href && /^https?:/i.test(href));
            return (
              <a
                href={href}
                rel={external ? "noreferrer" : undefined}
                target={external ? "_blank" : undefined}
                {...props}
              >
                {children}
              </a>
            );
          },
        }}
        rehypePlugins={[rehypeSanitize]}
        remarkPlugins={[remarkGfm]}
        urlTransform={resolveUrl}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
