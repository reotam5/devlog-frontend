import type { Meta, StoryObj } from "@storybook/react";
import PageLayout from "../page-layout/PageLayout";
import PostPage from "./PostPage";

const meta: Meta<typeof PostPage> = {
  title: "Components/PostPage",
  component: (props) => (
    <PageLayout>
      <PostPage {...props} />
    </PageLayout>
  ),
  argTypes: {
    emoji: { control: "text" },
    title: { control: "text" },
    username: { control: "text" },
    updatedAt: { control: "text" },
    userBio: { control: "text" },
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
  },
};
