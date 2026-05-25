import { useMemo, useState } from "react";
import type { User } from "../types";

const PAGE_SIZE = 10;

export default function usePagination(users: User[], pageSize = PAGE_SIZE) {
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = useMemo(() => Math.ceil(users.length / pageSize), [users, pageSize]);
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    const pageData = useMemo(() => users.slice(start, end), [users, start, end]);
    const hasNext = currentPage < totalPages;
    const hasPrev = currentPage > 1;

    function goToPage(pageNumber: number) {
        setCurrentPage(pageNumber);
    }
    function nextPage() {
        setCurrentPage(prv => Math.min(prv + 1, totalPages));
    }
    function prevPage() {
        setCurrentPage(prv => Math.max(prv - 1, 1));
    }

    return {
        pageData,
        currentPage,
        totalPages,
        goToPage,
        nextPage,
        prevPage,
        hasNext,
        hasPrev,
    }

}