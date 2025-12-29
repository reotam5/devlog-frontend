import type { Meta, StoryObj } from "@storybook/react";
import PostCategory from "./PostCategory";

const meta: Meta<typeof PostCategory> = {
  title: "Components/PostCategory",
  component: PostCategory,
  argTypes: {
    categoryName: { control: "text" },
    posts: { control: "object" },
  },
};

export default meta;
type Story = StoryObj<typeof PostCategory>;

export const Default: Story = {
  args: {},
};
