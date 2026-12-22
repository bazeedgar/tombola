import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Tabellone } from '@/components/ui/tabellone/tabellone';

const meta = {
    title: 'Components/Tabellone',
    component: Tabellone,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component:
                    'The tabellone shows all 90 numbers in 9 rows of 10. Extracted numbers are highlighted and the last extracted number gets a ring.',
            },
        },
    },
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <div className="flex h-[640px] w-[720px] flex-col bg-ink p-4">
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Tabellone>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {
    args: {
        extractedNumbers: [],
        lastNumber: null,
    },
};

export const SomeExtracted: Story = {
    args: {
        extractedNumbers: [1, 2, 3, 4, 5, 11, 12, 13, 14, 15, 21, 22, 23, 24, 25, 40, 77, 90],
        lastNumber: 25,
    },
};
