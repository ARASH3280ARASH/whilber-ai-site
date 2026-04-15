import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Link from "next/link";

type MarkdownBodyProps = {
  content: string;
};

export function MarkdownBody({ content }: MarkdownBodyProps) {
  return (
    <div className="markdown-content max-w-none space-y-4 text-slate-700 [&_a]:font-medium [&_a]:text-teal-700 [&_a]:underline-offset-2 hover:[&_a]:underline [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_li]:ms-5 [&_li]:mt-1 [&_ol]:list-decimal [&_p]:leading-relaxed [&_ul]:list-disc">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a({ href, children, ...props }) {
            if (href?.startsWith("/")) {
              return (
                <Link href={href} {...props}>
                  {children}
                </Link>
              );
            }
            return (
              <a href={href} rel="noopener noreferrer" {...props}>
                {children}
              </a>
            );
          },
        }}
      >
        {content.trim()}
      </ReactMarkdown>
    </div>
  );
}
