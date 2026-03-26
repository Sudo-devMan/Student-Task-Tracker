import { IsEnum, IsNotEmpty, IsString } from "class-validator";
import { PRIORITY, STATUS } from "../interfaces/task.interface";
import { PartialType } from "@nestjs/mapped-types";

export class CreateTaskDto {
    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsString()
    dueDate: Date;

    @IsEnum(STATUS)
    status: STATUS;

    @IsEnum(PRIORITY)
    priority: PRIORITY;

    id: string;

    createdAt: Date;

}

export class UpdateTaskDto extends PartialType(CreateTaskDto) {}
