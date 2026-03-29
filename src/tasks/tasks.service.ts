import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Task } from "src/users/entities/task.entity";
import { Repository } from "typeorm";
import { CreateTaskDto, UpdateTaskDto } from "./dtos/create-task.dto";

@Injectable()
export class TasksService {
    constructor(@InjectRepository(Task) private tasksRepository: Repository<Task>) {}

    findAll(userId: number): Promise<Task[]> {
        return this.tasksRepository.find({ where: {userId} })
    }

    findOne(id: number): Promise<Task | null> {
        return this.tasksRepository.findOne({ where: {id} })
    }

    async create(dto: CreateTaskDto) {
        const task = this.tasksRepository.create(dto)
        return this.tasksRepository.save(task)
    }

    async update(id: number, dto: UpdateTaskDto): Promise<Task> {
        const task = await this.findOne(id)
        const updated = {
            ...task,
            ...dto
        }
        return this.tasksRepository.save(updated)
    }

    async delete(id: number) {
        return await this.tasksRepository.delete(id)
    }
}
