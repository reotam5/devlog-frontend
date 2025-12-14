
import type { Meta, StoryObj } from "@storybook/react";
import HomeSubHeader from "./HomeSubHeader";

const meta: Meta<typeof HomeSubHeader> = {
  title: "Components/HomeSubHeader",
  component: HomeSubHeader,
  argTypes: {
    selectedTab: {
      control: { type: "radio" },
      options: ["trending", "explore"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof HomeSubHeader>;

export const Default: Story = {
  args: {
    selectedTab: "trending",
  },
};
