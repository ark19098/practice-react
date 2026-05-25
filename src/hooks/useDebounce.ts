import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number = 300): T {
    const [debouncedSearch, setDebouncdedSearch] = useState(value);

    useEffect(() => {
        const timeout = setTimeout(() => setDebouncdedSearch(value), delay);

        () => clearTimeout(timeout);
    });

    return debouncedSearch;
}