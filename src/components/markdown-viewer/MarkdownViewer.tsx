import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import { LinkPreview } from "./LinkPreview";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Button } from '@fluentui/react-components';
import { CopyRegular, CheckmarkRegular } from '@fluentui/react-icons';
import { useState } from 'react';

const CodeBlock = ({ inline, className, children, ...props }: any) => {
  const match = /language-(\w+)/.exec(className || '');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(String(children).replace(/\n$/, ''));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!inline && match) {
    return (
      <div className="relative group not-prose">
        <div className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <Button
            appearance="subtle"
            icon={copied ? <CheckmarkRegular /> : <CopyRegular />}
            onClick={handleCopy}
            className="bg-zinc-800 hover:bg-zinc-700 text-white"
          />
        </div>
        <SyntaxHighlighter
          style={vscDarkPlus}
          language={match[1]}
          PreTag="div"
          {...props}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      </div>
    );
  }

  return (
    <code className={className} {...props}>
      {children}
    </code>
  );
};

const MarkdownViewer: React.FC<{ children: string }> = ({ children }) => {
  return (
    <div className="prose prose-sm dark:prose-invert max-w-none" style={{ overflowX: 'hidden', width: '100%', minWidth: 0 }}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeSanitize]}
        components={{
          code: CodeBlock,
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