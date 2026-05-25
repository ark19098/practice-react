import { useCallback, useRef, useState } from 'react';

interface UseVirtualListOptions {
    itemCount:       number;
    rowHeight?:      number;
    containerHeight?: number;
    overscan?:       number;
}

interface UseVirtualListResult {
    containerRef:   React.RefObject<HTMLDivElement | null>;
    scrollTop:      number;
    totalHeight:    number;
    startIndex:     number;
    endIndex:       number;
    handleScroll:   (e: React.UIEvent<HTMLDivElement>) => void;
    scrollToTop:    () => void;
    scrollToIndex:  (index: number) => void;
}

const DEFAULT_ROW_H    = 52;
const DEFAULT_CONT_H   = 600;
const DEFAULT_OVERSCAN = 3;

export function useVirtualList({
    itemCount,
    rowHeight      = DEFAULT_ROW_H,
    containerHeight = DEFAULT_CONT_H,
    overscan       = DEFAULT_OVERSCAN,
}: UseVirtualListOptions): UseVirtualListResult {
    const [scrollTop, setScrollTop]   = useState(0);
    const containerRef                = useRef<HTMLDivElement>(null);

    const totalHeight = itemCount * rowHeight;

    const startIndex = Math.max(
        0,
        Math.floor(scrollTop / rowHeight) - overscan
    );

    const visibleCount = Math.ceil(containerHeight / rowHeight);

    const endIndex = Math.min(
        itemCount - 1,
        Math.floor(scrollTop / rowHeight) + visibleCount + overscan
    );

    const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
        setScrollTop(e.currentTarget.scrollTop);
    }, []);

    const scrollToTop = useCallback(() => {
        if (!containerRef.current) return;
        containerRef.current.scrollTop = 0;
    }, []);

    const scrollToIndex = useCallback((index: number) => {
        if (!containerRef.current) return;
        containerRef.current.scrollTop = index * rowHeight;
    }, [rowHeight]);

    return {
        containerRef,
        scrollTop,
        totalHeight,
        startIndex,
        endIndex,
        handleScroll,
        scrollToTop,
        scrollToIndex,
    };
}