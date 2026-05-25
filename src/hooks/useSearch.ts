import type { User } from "../types";

export default function useSearch(users: User[], query: string): User[] {
    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(query.toUpperCase())
    );

    return filteredUsers;
}