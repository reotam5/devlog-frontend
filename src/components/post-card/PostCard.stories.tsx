
import type { Meta, StoryObj } from "@storybook/react";
import PostCard from "./PostCard";

const meta: Meta<typeof PostCard> = {
  title: "Components/PostCard",
  component: PostCard,
  argTypes: {
    emoji: { control: "text" },
    title: { control: "text" },
    username: { control: "text" },
    userImage: { control: "text" },
    date: { control: "date" },
    likes: { control: "number" },
    comments: { control: "number" },
  },
};

export default meta;
type Story = StoryObj<typeof PostCard>;

export const Default: Story = {
  args: {
    emoji: '📝',
    title: 'My First Post',
    username: 'john_doe',
    userImage: 'https://example.com/avatar.jpg',
    date: new Date('2024-01-01'),
    likes: 42,
    comments: 7,
  },
};


