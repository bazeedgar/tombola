import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Card from '@/components/ui/card/card';
import { generateBoard } from '@/lib/tombola/boards';

const meta = {
    title: 'Components/Card',
    component: Card,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'A Tombola card component that displays a 3x9 grid with numbers.',
            },
        },
    },
    tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        numbers: generateBoard().next().value,
    },
};

export const WithText: Story = {
    args: {
        numbers: generateBoard().next().value,
        text: 'Sample Text',
    },
};
