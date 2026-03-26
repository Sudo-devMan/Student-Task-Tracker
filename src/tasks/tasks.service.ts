import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PRIORITY, STATUS, TaskInterface } from './interfaces/task.interface';
import { generateId } from 'src/utils/id.generator';

@Injectable()
export class TasksService {
    private tasks: TaskInterface[] = [];

    findAll(): TaskInterface[] {
        return this.tasks
    }

    findOne(id: string): TaskInterface | undefined {
        return this.tasks.find(task => task.id === id)
    }

    create(taskData: TaskInterface): TaskInterface {
        if (!taskData.title) {
            throw new BadRequestException('task requires title')
        }
        const newTask: TaskInterface = {
            id: generateId(),
            createdAt: new Date(),
            status: STATUS.pending,
            description: taskData.description ?? '',
            priority: taskData.priority ?? PRIORITY.low,
            title: taskData.title,
            dueDate: taskData.dueDate ?? new Date()
        }
        this.tasks.push(newTask)
        return newTask
    }

    update(id: string, updateData: Partial<TaskInterface>) {
        this.tasks.map(task => task.id === id ? {...task, ...updateData} : task)
        return this.tasks.find(task => task.id === id)
    }

    delete(id: string) {
        const task = this.tasks.find(t => t.id === id);
        if (!task) {throw new NotFoundException('Task not found')}
        const newTasks = this.tasks.filter(t => t.id !== id)
        return newTasks
    }
}
