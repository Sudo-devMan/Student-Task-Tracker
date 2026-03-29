import { IsBoolean, IsDate, IsEnum, IsInt, IsNotEmpty, IsString } from "class-validator";
import { PRIORITY, STATUS } from "../interfaces/task.interface";
import { PartialType } from "@nestjs/mapped-types";

export class CreateTaskDto {
    @IsString()
    title: string;

    @IsString()
    description: string;

    @IsInt()
    id: number;

    @IsInt()
    userId: number

    @IsBoolean()
    isComplete: boolean

    @IsDate()
    createdAt: Date;

}

export class UpdateTaskDto extends PartialType(CreateTaskDto) {}
