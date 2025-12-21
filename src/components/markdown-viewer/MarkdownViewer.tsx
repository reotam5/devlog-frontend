import Markdown from "react-markdown";

const MarkdownViewer: React.FC<{ children: string }> = ({ children }) => {
  return (
    <Markdown>
      {children as string}
    </Markdown>
  )
}

export default MarkdownViewer;