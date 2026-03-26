import { IsNotEmpty, IsString } from "class-validator";

export class Record<T, Y> {
    @IsString()
    @IsNotEmpty()
    username: T;

    @IsString()
    @IsNotEmpty()
    password: Y;
}
