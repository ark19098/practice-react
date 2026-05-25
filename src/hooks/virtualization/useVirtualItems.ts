import { useMemo } from 'react';

interface UseVirtualItemsOptions<T> {
    items:      T[];
    startIndex: number;
    endIndex:   number;
}

interface VirtualItem<T> {
    item:      T;
    realIndex: number;
}

export function useVirtualItems<T>({
    items,
    startIndex,
    endIndex,
}: UseVirtualItemsOptions<T>): VirtualItem<T>[] {
    return useMemo(() =>
        items
            .slice(startIndex, endIndex + 1)
            .map((item, i) => ({
                item,
                realIndex: startIndex + i,
            })),
        [items, startIndex, endIndex]
    );
}