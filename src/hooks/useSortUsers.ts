import { useMemo, useState } from "react";
import type { User } from "../types";
import { sortUser, type Criteria, type Order } from "../utils/user/sort";

export default function useSort(users: User[]) {
    const [order, setOrder] = useState<Order>('asc');
    const [criteria, setCriteria] = useState<Criteria | null>(null)

    const sortedUsers = useMemo(() => {
        if (!criteria) return users;
        return sortUser(users, criteria, order);
    }, [users, criteria, order]);

    function handleSortToggle(newCriteria: Criteria,) {
        console.log(newCriteria, 'New sort');
        if (newCriteria === criteria) {
            setOrder(prv => prv === 'asc' ? 'desc' : 'asc');
        } else {
            setCriteria(newCriteria);
            setOrder('asc')
        }
    }

    return {
        sortedUsers,
        handleSortToggle,
        criteria,
        order,
    }
}