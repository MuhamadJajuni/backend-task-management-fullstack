import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepo: Repository<Task>,
  ) {}

  async findAll(userId: number) {
    return this.taskRepo.find({
      where: { user: { id: userId } },
      select: ['id', 'title', 'description', 'status', 'createdAt'],
      order: { createdAt: 'ASC' },
    });
  }

  async create(dto: CreateTaskDto, userId: number) {
    const task = this.taskRepo.create({
      ...dto,
      user: { id: userId },
    });

    const saved = await this.taskRepo.save(task);

    return {
      id: saved.id,
      title: saved.title,
      description: saved.description,
      status: saved.status,
      createdAt: saved.createdAt,
    };
  }

  async update(id: number, dto: UpdateTaskDto, userId: number) {
    const task = await this.taskRepo.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    if (task.user.id !== userId) {
      throw new ForbiddenException('You cannot edit this task');
    }

    Object.assign(task, dto);
    return this.taskRepo.save(task);
  }

  async remove(id: number, userId: number) {
    const task = await this.taskRepo.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    if (task.user.id !== userId) {
      throw new ForbiddenException('You cannot delete this task');
    }

    await this.taskRepo.remove(task);
    return { message: 'Task deleted successfully' };
  }
}
