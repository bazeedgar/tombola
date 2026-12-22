import { useEffect } from 'react';

/** Keeps the screen from dimming while `active`, on browsers that support it. */
export function useWakeLock(active: boolean) {
    useEffect(() => {
        if (!active || !('wakeLock' in navigator)) return;

        let lock: WakeLockSentinel | undefined;
        let cancelled = false;
        const acquire = async () => {
            try {
                const next = await navigator.wakeLock.request('screen');
                if (cancelled) await next.release();
                else lock = next;
            } catch {
                // Denied, e.g. in low power mode: the screen just behaves as usual.
            }
        };
        // The browser drops the lock whenever the page is hidden.
        const onVisibilityChange = () => {
            if (document.visibilityState === 'visible') acquire();
        };

        acquire();
        document.addEventListener('visibilitychange', onVisibilityChange);
        return () => {
            cancelled = true;
            document.removeEventListener('visibilitychange', onVisibilityChange);
            lock?.release();
        };
    }, [active]);
}
