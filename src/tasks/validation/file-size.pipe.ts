import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class FileSizeLimiter implements PipeTransform {
    transform(value: any, metadata: ArgumentMetadata) {
        const size = value.size
        const LIMIT = 3000000; // 3mb

        if (size > LIMIT) {
            throw new BadRequestException('Exceeded file limit of 3MB')
        }

        return value
    }
}
