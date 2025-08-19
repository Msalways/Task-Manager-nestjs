/* eslint-disable @typescript-eslint/no-unsafe-call */
import { IsEnum } from 'class-validator';

export enum TaskStatus {
  Pending = 'Pending',
  Completed = 'Completed',
}

export class UpdateTaskStatusDto {
  @IsEnum(TaskStatus)
  status: TaskStatus;
}
