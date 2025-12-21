
import type { Meta, StoryObj } from "@storybook/react";
import PostAuthorCard from "./PostAuthorCard";

const meta: Meta<typeof PostAuthorCard> = {
  title: "Components/PostAuthorCard",
  component: PostAuthorCard,
  argTypes: {
  },
};

export default meta;
type Story = StoryObj<typeof PostAuthorCard>;

export const Default: Story = {
  args: {
  },
};



