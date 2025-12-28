import type { Meta, StoryObj } from "@storybook/react";
import PostCard from "./PostCard";

const meta: Meta<typeof PostCard> = {
  title: "Components/PostCard",
  component: PostCard,
  argTypes: {},
};

export default meta;
type Story = StoryObj<typeof PostCard>;

export const Default: Story = {
  args: {},
};
