import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
import { z, type ZodType } from "zod";
import { PRIORITY } from "../interfaces/task.interface";

@Injectable()
export class ZodValidationPipe implements PipeTransform {
    constructor(private schema: ZodType) {}
    transform(value: unknown, metadata: ArgumentMetadata) {
        try {
            const parsedData = this.schema.parse(value)
            return parsedData
        } catch(err) {
            throw new BadRequestException()
        }
    }
}

export const createTaskSchema = z.object({
    title: z.string(),
    description: z.string(),
    dueDate: z.date(),
    priority: z.enum(PRIORITY)
}).required()

export type CreateTaskZodDto = z.infer<typeof createTaskSchema>
