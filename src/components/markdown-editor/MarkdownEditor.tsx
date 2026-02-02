
import { Button } from "@fluentui/react-components";
import { SendRegular } from "@fluentui/react-icons";
import {
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  codeBlockPlugin,
  codeMirrorPlugin,
  headingsPlugin,
  InsertCodeBlock,
  listsPlugin,
  ListsToggle,
  MDXEditor,
  quotePlugin,
  Separator,
  toolbarPlugin,
  UndoRedo,
  type MDXEditorMethods,
} from "@mdxeditor/editor";
import "@mdxeditor/editor/style.css";
import { useRef } from "react";
import { useStyles } from "./MarkdownEditor.style";

interface MarkdownEditorProps {
  buttonText?: string;
  onClickSubmit?: (markdown: string) => void;
  placeholder?: string;
}

const MarkdownEditor = ({
  buttonText,
  onClickSubmit,
  placeholder,
}: MarkdownEditorProps) => {
  const classes = useStyles();
  const markdownRef = useRef<MDXEditorMethods>(null);

  return (
    <div className={classes.container}>
      <div>
        <MDXEditor
          markdown=""
          ref={markdownRef}
          contentEditableClassName={`${classes.contentEditable} prose prose-sm dark:prose-invert max-w-none`}
          placeholder={placeholder}
          plugins={[
            headingsPlugin(),
            quotePlugin(),
            listsPlugin(),

            codeBlockPlugin({ defaultCodeBlockLanguage: 'js' }),
            codeMirrorPlugin({ codeBlockLanguages: { js: 'JavaScript', css: 'CSS', html: 'HTML', ts: 'TypeScript', tsx: 'TSX', jsx: 'JSX', json: 'JSON', python: 'Python', java: 'Java', cpp: 'C++', go: 'Go', rust: 'Rust', sql: 'SQL', bash: 'Bash', yaml: 'YAML', markdown: 'Markdown' } }),
            toolbarPlugin({
              toolbarClassName: classes.toolbar,
              toolbarContents: () => (
                <>
                  {/* https://github.com/mdx-editor/editor/blob/main/src/plugins/toolbar/components/UndoRedo.tsx */}
                  <UndoRedo />
                  <Separator />
                  <BoldItalicUnderlineToggles />
                  <ListsToggle />
                  <Separator />
                  <BlockTypeSelect />
                  <Separator />
                  <InsertCodeBlock />
                </>
              ),
            }),
          ]}
        />
      </div>

      <div className={classes.footer}>
        <Button
          appearance="primary"
          shape="circular"
          icon={<SendRegular />}
          onClick={async () => {
            const markdown = markdownRef.current?.getMarkdown();
            await onClickSubmit?.(markdown || "");
            markdownRef.current?.setMarkdown("");
          }}
        >
          {buttonText}
        </Button>
      </div>
    </div>
  );
};

export default MarkdownEditor;
