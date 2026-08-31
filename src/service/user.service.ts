import { AppError } from "../error/app-error.js";
import type { IUser } from "../model/user.model.js";

export class UserService {
  private users: IUser[] = [
    { id: 1, name: "Luca", email: "sssssssssssssss", isActive: true },
    { id: 2, name: "Vuca", email: "ddddddddd", isActive: false },
    { id: 3, name: "Juca", email: "aaaaaaaaaa", isActive: true },
    { id: 4, name: "Ruca", email: "xxxxxxxxxxxxxxm", isActive: false },
    { id: 5, name: "Cuca", email: "nnnnnnnnnnnn", isActive: true },
  ];

  getAll(): IUser[] {
    return this.users;
  }

  getById(id: number): IUser | undefined {
    return this.users.find((user) => user.id === id);
  }

  create(user: IUser): IUser {
    if (this.getById(user.id)) {
      throw new AppError(`User with id ${user.id} already exists`, 400);
    }

    this.users.push(user);
    return user;
  }

  update(id: number, changes: Partial<IUser>): IUser | undefined {
    const user = this.users.find((user) => user.id === id);

    if (!user) {
      return undefined;
    }

    if (changes.name !== undefined) {
      user.name = changes.name;
    }

    if (changes.email !== undefined) {
      user.email = changes.email;
    }

    if (changes.isActive !== undefined) {
      user.isActive = changes.isActive;
    }

    return user;
  }

  delete(id: number): boolean {
    const userIndex = this.users.findIndex((user) => user.id === id);

    if (userIndex === -1) {
      return false;
    }

    this.users.splice(userIndex, 1);
    return true;
  }
}
