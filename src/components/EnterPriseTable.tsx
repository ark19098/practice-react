import { useEffect, useMemo, useState } from "react";
import useSort from "../hooks/useSortUsers";
import { generateUsers } from "../utils/mockData";
import UserTable from "./UserTable";
import { useDebounce } from "../hooks/useDebounce";
import useSearch from "../hooks/useSearch";
import Pagination from "./Pagination";
import usePagination from "../hooks/usePagniation";

export default function EnterpriseTable() {
    const [query, setQuery] = useState('');
    const debouncedQuery = useDebounce(query);

    const allUsers = useMemo(() => generateUsers(5_000), []);

    const filteredUsers = useSearch(allUsers, debouncedQuery);

    const { sortedUsers, handleSortToggle, criteria, order } = useSort(filteredUsers);

    const { pageData, currentPage, goToPage, nextPage, prevPage, totalPages, hasNext, hasPrev } = usePagination(sortedUsers);

    useEffect(() => {
        goToPage(1);
    }, [debouncedQuery]);

    return (
        <div className="flex flex-col items-center justify-center gap-12 mt-16">
            <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border p-2 text-xl w-100"
            />
            <UserTable
                users={pageData}
                onSort={handleSortToggle}
                sortCriteria={criteria}
                sortOrder={order}
            />
            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onGoTo={goToPage}
                onNext={nextPage}
                onPrev={prevPage}
                hasNext={hasNext}
                hasPrev={hasPrev}
            />
        </div>
    );
}