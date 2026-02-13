export type UserStatus = "Active" | "Pending" | "Inactive" | "Banned";

export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  country: string;
  status: UserStatus;
  avatar?: string;
}

export type SortKey = "name" | "email" | "age" | "id";
export type SortDirection = "asc" | "desc";

export interface SortConfig {
  key: SortKey;
  direction: SortDirection;
}

export interface UserFilters {
  search: string;
  status: UserStatus | "All";
  country: string | "All";
}
