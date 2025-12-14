import type { Meta, StoryObj } from '@storybook/react';
import Header from './Header';

const meta = {
  title: 'Components/Header',
  component: Header,
  parameters: {
    layout: 'fullwidth',
  },
  tags: ['autodocs'],
  argTypes: {
    isLoggedIn: {
      control: 'boolean',
      description: 'Whether the user is logged in',
    },
    username: {
      control: 'text',
      description: 'The username to display when logged in',
    },
    userImage: {
      control: 'text',
      description: 'The user avatar image URL',
    },
    theme: {
      control: 'radio',
      options: ['light', 'dark'],
      description: 'Current theme',
    },
    setTheme: {
      action: 'setTheme',
      description: 'Theme change handler',
    },
    onClickSearch: {
      action: 'onClickSearch',
      description: 'Search button click handler',
    },
    onClickLogin: {
      action: 'onClickLogin',
      description: 'Login button click handler',
    },
  },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoggedOut: Story = {
  args: {
    isLoggedIn: false,
    theme: 'light',
    setTheme: () => { },
    onClickSearch: () => { },
    onClickLogin: () => { },
  },
};

export const LoggedIn: Story = {
  args: {
    isLoggedIn: true,
    username: 'John Doe',
    userImage: 'https://randomuser.me/api/portraits/men/32.jpg',
    theme: 'dark',
    setTheme: () => { },
    onClickSearch: () => { },
    onClickLogin: () => { },
  },
};

