import { ReactNode } from 'react';

export default function Stack({ children }: { children: ReactNode }) {
    return (
        <div className="relative w-full">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-3 border-2 border-black bg-white" />
            <div className="absolute inset-0 translate-x-2 translate-y-2 -rotate-2 border-2 border-black bg-white" />
            <div className="relative">{children}</div>
        </div>
    );
}
