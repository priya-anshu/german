    import { useEffect, useState } from "react";

    // Avoids a server/client mismatch when reading saved progress.
    export function useHydrated() {
    const [hydrated, setHydrated] = useState(false);
    useEffect(() => setHydrated(true), []);
    return hydrated;
    }