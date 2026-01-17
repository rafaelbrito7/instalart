import {
  Controller,
  Get,
  Post,
  Body,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { GetCurrentUserId } from '@/common/decorators/get-current-user.decorator';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() createTaskDto: CreateTaskDto,
    @GetCurrentUserId() userId: string,
  ) {
    return this.tasksService.create(createTaskDto, userId);
  }

  @Get()
  async findAllInstallersTasks(@GetCurrentUserId() userId: string) {
    return await this.tasksService.findAllInstallersTasks(userId);
  }

  // @Get(':installerId/')
  // findByInstaller(@Param('installerId') installerId: string) {
  //   return await this.tasksService.
  // }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateTaskDto: UpdateTaskDto) {
  //   return this.tasksService.update(+id, updateTaskDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.tasksService.remove(+id);
  // }
}
