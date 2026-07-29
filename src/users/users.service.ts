import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { User } from './user.interface';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class UsersService {
  private users: User[] = [];

  constructor() {
    this.seed();
  }

  private seed() {
    this.users = [
      {
        id: randomUUID(),
        name: 'Store Admin',
        email: 'admin@fitshop.com',
        password: bcrypt.hashSync('admin123', 10),
        role: Role.Admin,
      },
      {
        id: randomUUID(),
        name: 'Demo User',
        email: 'user@fitshop.com',
        password: bcrypt.hashSync('user123', 10),
        role: Role.User,
      },
    ];
  }

  // Strips password before returning to clients
  findAll() {
    return this.users.map(({ password, ...rest }) => rest);
  }

  findByEmail(email: string): User | undefined {
    return this.users.find((u) => u.email === email);
  }

  findById(id: string): User | undefined {
    return this.users.find((u) => u.id === id);
  }

  async create(name: string, email: string, password: string): Promise<User> {
    const user: User = {
      id: randomUUID(),
      name,
      email,
      password: await bcrypt.hash(password, 10),
      role: Role.User,
    };
    this.users.push(user);
    return user;
  }
}