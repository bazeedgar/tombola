'use client';

import { createContext, type ReactNode, useContext, useState } from 'react';

interface GameGuard {
    inProgress: boolean;
    setInProgress: (inProgress: boolean) => void;
    pendingHref: string | null;
    setPendingHref: (href: string | null) => void;
}

const GameGuardContext = createContext<GameGuard>({
    inProgress: false,
    setInProgress: () => {},
    pendingHref: null,
    setPendingHref: () => {},
});

export function GameGuardProvider({ children }: { children: ReactNode }) {
    const [inProgress, setInProgress] = useState(false);
    const [pendingHref, setPendingHref] = useState<string | null>(null);

    return (
        <GameGuardContext value={{ inProgress, setInProgress, pendingHref, setPendingHref }}>
            {children}
        </GameGuardContext>
    );
}

export const useGameGuard = () => useContext(GameGuardContext);
