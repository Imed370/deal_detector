import { useEffect, useState } from "react";

export function useUptime(startedAt?: number) {
    const [now, setNow] = useState(() => Date.now());

    useEffect(() => {
        const interval = setInterval(() => {
            setNow(Date.now());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    if (!startedAt) return 0;

    const uptimeSeconds = Math.floor(now / 1000 - startedAt);

    return uptimeSeconds;
}

export function formatUptime(seconds: number) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    return `${h}h ${m}m ${s}s`;
}