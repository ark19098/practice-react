import type { User } from "../../types";

export type Criteria =
  | 'name'
  | 'dept'
  | 'status'

export type Order =
  | 'asc'
  | 'desc'

export function sortUser(users: User[], criteria: Criteria, order: Order = 'asc') {
    switch(criteria) {
        case 'name':
            return users.sort((u1, u2) => order === 'asc' ?
                u1.name.localeCompare(u2.name) :
                u2.name.localeCompare(u1.name)
            );
        case 'dept':
            return users.sort((u1, u2) => order === 'asc' ?
                u1.dept.localeCompare(u2.dept) :
                u2.dept.localeCompare(u1.dept)
            );
        default: return users;
    }
}