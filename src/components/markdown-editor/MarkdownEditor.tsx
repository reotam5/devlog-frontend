import { Button } from '@fluentui/react-components';
import { SendRegular } from '@fluentui/react-icons';
import { BlockTypeSelect, BoldItalicUnderlineToggles, headingsPlugin, listsPlugin, ListsToggle, MDXEditor, quotePlugin, Separator, toolbarPlugin, UndoRedo, type MDXEditorMethods } from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';
import { useRef } from "react";
import { useTranslation } from 'react-i18next';
import { useStyles } from "./MarkdownEditor.style";

const MarkdownEditor = () => {
  const classes = useStyles();
  const markdownRef = useRef<MDXEditorMethods>(null);
  const { t } = useTranslation();

  return (
    <div className={classes.container}>
      <div>
        <MDXEditor
          markdown=""
          ref={markdownRef}
          contentEditableClassName={classes.contentEditable}
          plugins={[
            headingsPlugin(),
            quotePlugin(),
            listsPlugin(),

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
                </>
              )
            }),
          ]}
        />
      </div>

      <div className={classes.footer}>
        <Button
          appearance="primary"
          icon={<SendRegular />}
          onClick={() => {
            const markdown = markdownRef.current?.getMarkdown();
            console.log(markdown);
          }}
        >
          {t('page.post.button.reply')}
        </Button>
      </div>
    </div>
  )
}

export default MarkdownEditor;