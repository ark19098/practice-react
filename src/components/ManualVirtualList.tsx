import { useVirtualItems } from '../../hooks/useVirtualItems';
import { useVirtualList } from '../../hooks/useVirtualList';
import type { User } from '../../types';
import VirtualListItem from './VirtualListItem';

const ROW_HEIGHT     = 52;
const CONTAINER_HEIGHT = 600;

interface Props {
    items: User[];
}

export default function ManualVirtualList({ items }: Props) {
    const {
        containerRef,
        scrollTop,
        totalHeight,
        startIndex,
        endIndex,
        handleScroll,
        scrollToTop,
    } = useVirtualList({
        itemCount:       items.length,
        rowHeight:       ROW_HEIGHT,
        containerHeight: CONTAINER_HEIGHT,
    });

    const virtualItems = useVirtualItems({
        items,
        startIndex,
        endIndex,
    });

    return (
        <div className="relative">
            <ListHeader
                itemCount={items.length}
                onScrollToTop={scrollToTop}
            />

            <div
                ref={containerRef}
                onScroll={handleScroll}
                style={{
                    height:   CONTAINER_HEIGHT,
                    overflowY: 'auto',
                    position: 'relative',
                }}
                className="border border-white/10 bg-gray-900/50"
            >
                <div style={{ height: totalHeight, position: 'relative' }}>
                    {virtualItems.map(({ item, realIndex }) => (
                        <VirtualListItem
                            key={item.id}
                            user={item}
                            style={{
                                position: 'absolute',
                                top:      realIndex * ROW_HEIGHT,
                                left:     0,
                                right:    0,
                                height:   ROW_HEIGHT,
                            }}
                        />
                    ))}
                </div>
            </div>

            <DebugBar
                scrollTop={scrollTop}
                startIndex={startIndex}
                endIndex={endIndex}
                rendered={virtualItems.length}
                total={items.length}
            />
        </div>
    );
}

function ListHeader({
    itemCount,
    onScrollToTop,
}: {
    itemCount:     number;
    onScrollToTop: () => void;
}) {
    return (
        <div className="flex items-center justify-between px-4 py-3
                        border border-white/10 border-b-0 rounded-t-lg
                        bg-gray-800/80">
            <div>
                <h2 className="text-sm font-medium text-gray-200">
                    Virtual list — manual
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                    {itemCount.toLocaleString()} total items
                </p>
            </div>
            <button
                onClick={onScrollToTop}
                className="text-xs px-3 py-1.5 rounded border border-white/10
                           text-gray-400 hover:text-gray-200 hover:bg-white/5
                           transition-colors cursor-pointer"
            >
                Scroll to top
            </button>
        </div>
    );
}

function DebugBar({
    scrollTop,
    startIndex,
    endIndex,
    rendered,
    total,
}: {
    scrollTop:  number;
    startIndex: number;
    endIndex:   number;
    rendered:   number;
    total:      number;
}) {
    return (
        <div className="flex gap-6 px-4 py-2 text-xs text-gray-500
                        border border-white/5 rounded-b-lg bg-gray-900/30">
            <span>
                scrollTop:{' '}
                <strong className="text-gray-400">
                    {Math.round(scrollTop)}px
                </strong>
            </span>
            <span>
                rows:{' '}
                <strong className="text-gray-400">
                    {startIndex}–{endIndex}
                </strong>
            </span>
            <span>
                DOM nodes:{' '}
                <strong className="text-green-500">{rendered}</strong>
                {' '}/ {total}
            </span>
        </div>
    );
}