import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';

export type User = { id: number; name: string; email: string };

@Injectable()
export class UsersService {
  private users: User[] = [];
  private nextId = 1;

  create(dto: CreateUserDto): User {
    const exists = this.users.some(
      (u) => u.email.toLowerCase() === dto.email.toLowerCase(),
    );
    if (exists) throw new BadRequestException('Email already exists.');

    const user: User = { id: this.nextId++, name: dto.name, email: dto.email };
    this.users.push(user);
    return user;
  }

  findAll(): User[] {
    return this.users;
  }

  findById(id: number): User {
    const user = this.users.find((u) => u.id === id);
    if (!user) throw new NotFoundException('User not found.');
    return user;
  }

  findByEmail(email: string): User | undefined {
    return this.users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );
  }
}
