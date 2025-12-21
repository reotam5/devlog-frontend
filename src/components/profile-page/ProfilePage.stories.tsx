
import type { Meta, StoryObj } from "@storybook/react";
import PageLayout from "../page-layout/PageLayout";
import ProfilePage from "./ProfilePage";

const meta: Meta<typeof ProfilePage> = {
  title: "Components/ProfilePage",
  component: (props) => <PageLayout><ProfilePage {...props} /></PageLayout>,
  argTypes: {
    bio: { control: "text" },
    userImage: { control: "text" },
    username: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof ProfilePage>;

export const Default: Story = {
  args: {
    username: "dev_user",
    userImage: "https://example.com/path-to-user-image.jpg",
    bio: "Passionate developer sharing my coding journey and projects.",
  },
};





