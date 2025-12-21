
import type { Meta, StoryObj } from "@storybook/react";
import PageLayout from "../page-layout/PageLayout";
import PostPage from "./PostPage";

const meta: Meta<typeof PostPage> = {
  title: "Components/PostPage",
  component: (props) => <PageLayout><PostPage {...props} /></PageLayout>,
  argTypes: {
    emoji: { control: "text" },
    title: { control: "text" },
    username: { control: "text" },
    updatedAt: { control: "text" },
    userBio: { control: "text" },
    sections: { control: "object" },
  },
};

export default meta;
type Story = StoryObj<typeof PostPage>;

export const Default: Story = {
  args: {
    emoji: "📝",
    title: "My First Devlog Post",
    username: "dev_user",
    updatedAt: "2024-04-01",
    userBio: "Passionate developer sharing my coding journey and projects.",
    sections: [
      {
        createdAt: "2024-04-01",
        username: "dev_user",
        replyCount: 2,
        content: `
## Typographic replacements

Enable typographer option to see result.

(c) (C) (r) (R) (tm) (TM) (p) (P) +-

test.. test... test..... test?..... test!....

!!!!!! ???? ,,  -- ---

"Smartypants, double quotes" and 'single quotes'


## Emphasis

**This is bold text**

__This is bold text__

*This is italic text*

_This is italic text_

~~Strikethrough~~


## Blockquotes


> Blockquotes can also be nested...
>> ...by using additional greater-than signs right next to each other...
> > > ...or with spaces between arrows.

        `,
      }
    ]
  },
};




