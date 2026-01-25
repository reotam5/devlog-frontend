import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { LinkPreview } from "./LinkPreview";

const MarkdownViewer: React.FC<{ children: string }> = ({ children }) => {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none" style={{ overflowX: 'hidden', width: '100%', minWidth: 0 }}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        components={{
          a: ({ node, href, ...props }) => {
            // Show preview for all external URLs
            if (href && (href.startsWith('http://') || href.startsWith('https://'))) {
              return <LinkPreview url={href} />;
            }
            // Regular link for relative URLs
            return <a {...props} href={href} target="_blank" rel="noopener noreferrer" />;
          },
        }}
      >
        {children as string}
      </Markdown>
    </div>
  );
};

export default MarkdownViewer;