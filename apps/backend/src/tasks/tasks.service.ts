/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateTaskStatusDto } from './dto/update-task-status.dto';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}
  create(createTaskDto: CreateTaskDto) {
    return this.prisma.tasks.create({
      data: {
        ...createTaskDto,
        description: createTaskDto.description ?? '',
      },
    });
  }

  findAll() {
    return this.prisma.tasks.findMany();
  }

  findOne(id: string) {
    return this.prisma.tasks.findUnique({ where: { id } });
  }

  update(id: string, updateTaskDto: UpdateTaskStatusDto) {
    return this.prisma.tasks.update({
      where: { id },
      data: updateTaskDto,
    });
  }

  remove(id: string) {
    return this.prisma.tasks.delete({ where: { id } });
  }
}
