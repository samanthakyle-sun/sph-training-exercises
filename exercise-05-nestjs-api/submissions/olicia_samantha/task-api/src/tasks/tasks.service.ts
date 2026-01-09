import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from './task-status.enum';

export type Task = {
  id: number;
  title: string;
  description?: string;
  status: TaskStatus;
  userId: number;
};

@Injectable()
export class TasksService {
  private tasks: Task[] = [];
  private nextId = 1;

  constructor(private readonly usersService: UsersService) {}

  create(userId: number, dto: CreateTaskDto): Task {
    // Ensure user exists
    this.usersService.findById(userId);

    const task: Task = {
      id: this.nextId++,
      title: dto.title,
      description: dto.description,
      status: dto.status ?? TaskStatus.PENDING,
      userId,
    };

    this.tasks.push(task);
    return task;
  }

  findAllByUser(userId: number, status?: TaskStatus, page = 1, limit = 10) {
    // Ensure user exists
    this.usersService.findById(userId);

    const filtered = this.tasks.filter((t) => {
      if (t.userId !== userId) return false;
      if (!status) return true;
      return t.status === status;
    });

    const total = filtered.length;
    const safePage = Math.max(1, page);
    const safeLimit = Math.min(50, Math.max(1, limit)); // cap limit
    const start = (safePage - 1) * safeLimit;

    return {
      data: filtered.slice(start, start + safeLimit),
      meta: {
        page: safePage,
        limit: safeLimit,
        total,
        totalPages: Math.max(1, Math.ceil(total / safeLimit)),
      },
    };
  }

  findOneByUser(userId: number, taskId: number): Task {
    const task = this.tasks.find((t) => t.id === taskId && t.userId === userId);
    if (!task) throw new NotFoundException('Task not found.');
    return task;
  }

  updateByUser(userId: number, taskId: number, dto: UpdateTaskDto): Task {
    const task = this.findOneByUser(userId, taskId);

    if (dto.title !== undefined) task.title = dto.title;
    if (dto.description !== undefined) task.description = dto.description;
    if (dto.status !== undefined) task.status = dto.status;

    return task;
  }

  removeByUser(userId: number, taskId: number) {
    const task = this.findOneByUser(userId, taskId);
    this.tasks = this.tasks.filter((t) => t.id !== task.id);
    return { message: 'Task deleted.' };
  }
}
