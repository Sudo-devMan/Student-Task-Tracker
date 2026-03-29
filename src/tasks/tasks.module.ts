import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { MulterModule } from '@nestjs/platform-express';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Task } from 'src/users/entities/task.entity';

@Module({
  controllers: [TasksController],
  providers: [TasksService],
  imports: [
    MulterModule.registerAsync({
      useFactory: () => ({
        dest: './uploads'
      })
    }),
    TypeOrmModule.forFeature([Task])
  ]
})
export class TasksModule {}
