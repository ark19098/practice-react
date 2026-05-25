
export type Department =
  | 'sales'
  | 'it'
  | 'hr'
  | 'marketing'

export type Status =
  | 'active'
  | 'deactivated'


export interface User {
    id: number;
    name: string;
    dept: Department;
    status: Status
}