import { Injectable } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { TasksRepository } from './tasks.repository';
import { InstallersService } from '@/modules/users';

@Injectable()
export class TasksService {
  constructor(
    private readonly tasksRepository: TasksRepository,
    private readonly installersService: InstallersService,
  ) {}

  async create(dto: CreateTaskDto, userId: string) {
    const installer = await this.installersService.getInstallerByUserId(userId);

    const task = await this.tasksRepository.create(dto, installer.id);

    return task;
  }

  async findAllInstallersTasks(installerId: string) {
    return await this.tasksRepository.findAllInstallersTasks(installerId);
  }

  async findById(id: string) {
    return await this.tasksRepository.findById(id);
  }

  // update(id: number, updateTaskDto: UpdateTaskDto) {
  //   return `This action updates a #${id} task`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} task`;
  // }
}
