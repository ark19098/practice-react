import { ChevronDown, ChevronUp } from "lucide-react";
import type { User } from "../types";
import type { Criteria, Order } from "../utils/user/sort";

interface UserTableProps {
    users: User[];
    onSort: (criteria: Criteria) => void;
    sortCriteria: Criteria | null;
    sortOrder: Order;
}

export default function UserTable({ users, onSort, sortCriteria, sortOrder }: UserTableProps) {
    const isActive = (col: Criteria) => col === sortCriteria;

    return (
        <table className="border text-xl w-xl">
            <thead className="border">
                <tr className="border">
                    <th className="border p-4">Id</th>
                    <th className="border p-4 ">
                        <div className="flex gap-2 items-center">
                            <span >Name</span>
                            <span className="flex flex-col cursor-pointer" onClick={() => onSort('name')}>
                                <ChevronUp size={12} className={isActive('name') && sortOrder === 'asc' ? 'text-indigo-600': 'text-gray-300'} />
                                <ChevronDown size={12} className={isActive('name') && sortOrder === 'asc' ? 'text-indigo-600': 'text-gray-300'} />
                            </span>
                        </div>
                    </th>
                    <th className="border p-4 flex gap-2 items-center">
                        <div className="flex gap-2 items-center">
                            <span>Department</span>
                            <span className="flex flex-col cursor-pointer" onClick={() => onSort('dept')}>
                                <ChevronUp size={12} className={isActive('dept') && sortOrder === 'asc' ? 'text-indigo-600': 'text-gray-300'} />
                                <ChevronDown size={12} className={isActive('dept') && sortOrder === 'asc' ? 'text-indigo-600': 'text-gray-300'} />
                            </span>
                        </div>
                    </th>
                    <th className="border p-4">Status</th>
                </tr>
            </thead>
            <tbody className="border">
                {users.map((user) => (
                    <tr key={`${user.id} ${user.name}`} className="border">
                        <td className="border p-4">{user.id}</td>
                        <td className="border p-4">{user.name}</td>
                        <td className="border p-4">{user.dept}</td>
                        <td className="border p-4">{user.status}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}