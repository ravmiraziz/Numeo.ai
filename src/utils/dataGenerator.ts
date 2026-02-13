import { faker } from "@faker-js/faker";
import type { User, UserStatus } from "../types";

const statuses: UserStatus[] = ["Active", "Pending", "Inactive", "Banned"];

export const generateMockUsers = (count: number): User[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: (10482 - i).toString(),
    name: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    age: faker.number.int({ min: 18, max: 75 }),
    country: faker.location.country(),
    status: faker.helpers.arrayElement(statuses),
    avatar: `https://i.pravatar.cc/150?u=${i}`,
  }));
};
