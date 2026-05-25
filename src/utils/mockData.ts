import type { Department, Status, User } from "../types";

const departments: Department[] = ['hr', 'it', 'marketing', 'sales'];
const statuses: Status[] = ['active', 'deactivated'];

function seededRandom() {
    return () => Math.random();
}

export function generateUsers(count: number = 5_000): User[] {
    const rand = seededRandom();
    const users: User[] = [];

    for (let i = 0; i < count; i++) {
        users.push({
            id: i + 1,
            name: `User ${i}`,
            dept: departments[Math.floor(rand() * 10) % departments.length],
            status: statuses[Math.floor(rand() * 10) % statuses.length],
        });
    }

    return users;
}