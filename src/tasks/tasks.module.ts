import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { MulterModule } from '@nestjs/platform-express';

@Module({
  controllers: [TasksController],
  providers: [TasksService],
  imports: [
    MulterModule.registerAsync({
      useFactory: () => ({
        dest: './uploads'
      })
    })
  ]
})
export class TasksModule {}
