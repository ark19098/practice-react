import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onNext: () => void;
    onPrev: () => void;
    onGoTo: (page: number) => void;
    hasNext: boolean;
    hasPrev: boolean;
}

export default function Pagination({
    currentPage,
    totalPages,
    onNext,
    onPrev,
    onGoTo,
    hasNext,
    hasPrev
}: PaginationProps) {
    const start = Math.max(1, currentPage - 2);        // 2 pages before current
    const end   = Math.min(totalPages, currentPage + 3); // 2 pages after current
    const windowPages = Array.from({ length: end - start }, (_, i) => start + i);

    const btnClass = "border p-1 rounded-[1px] aspect-square cursor-pointer";

    return (
        <div className="flex gap-2">
            <button className={btnClass} disabled={!hasPrev} onClick={onPrev}>
                <ChevronLeft />
            </button>

            {start > 1 && <>
                <button className={btnClass} onClick={() => onGoTo(1)}>1</button>
                {start > 2 && <span className="tracking-widest">...</span>}
            </>}

            {windowPages.map(p => (
                <button
                    key={p}
                    className={`${btnClass} ${currentPage === p ? "bg-gray-300 text-black" : ""}`}
                    onClick={() => onGoTo(p)}>
                    {p}
                </button>
            ))}

            {end < totalPages && <>
                {end < totalPages - 1 && <span className="tracking-widest">...</span>}
                <button className={btnClass} onClick={() => onGoTo(totalPages)}>{totalPages}</button>
            </>}


            <button className={btnClass} disabled={!hasNext} onClick={onNext}>
                <ChevronRight />
            </button>
        </div>
            
    );
}