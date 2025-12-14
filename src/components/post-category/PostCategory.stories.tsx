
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
  args: {
    categoryName: "Tech",
    posts: [
      {
        emoji: '💻',
        title: 'Understanding React Hooks',
        username: 'tech_guru',
        userImage: 'https://example.com/tech_guru.jpg',
        date: new Date('2024-02-15'),
        likes: 120,
        comments: 15,
      },
      {
        emoji: '📱',
        title: 'Mobile Development Trends in 2024',
        username: 'dev_master',
        userImage: 'https://example.com/dev_master.jpg',
        date: new Date('2024-03-10'),
        likes: 95,
        comments: 8,
      },
    ],
  },
};



