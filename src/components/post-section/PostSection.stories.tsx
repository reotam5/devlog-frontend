
import type { Meta, StoryObj } from "@storybook/react";
import PageLayout from "../page-layout/PageLayout";
import PostSection from "./PostSection";

const meta: Meta<typeof PostSection> = {
  title: "Components/PostSection",
  component: (props) => <PageLayout><PostSection {...props} /></PageLayout>,
  argTypes: {
  },
};

export default meta;
type Story = StoryObj<typeof PostSection>;

export const Default: Story = {
  args: {
  },
};




