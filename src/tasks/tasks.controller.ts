import { Body, Controller, Delete, FileTypeValidator, FileValidator, Get, HttpStatus, MaxFileSizeValidator, Param, ParseFilePipe, ParseFilePipeBuilder, ParseIntPipe, Post, Put, Req, UploadedFile, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto, UpdateTaskDto } from './dtos/create-task.dto';
import { FileFieldsInterceptor, FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { Public } from 'src/auth/auth.decorator';
import { FileSizeLimiter } from './validation/file-size.pipe';
import { GetUser } from 'src/users/req-user.decorator';

@Controller('tasks')
export class TasksController {

    constructor(private readonly taskService: TasksService) {}

    @Get()
    findAll(@GetUser() user: any) {
        return this.taskService.findAll(user.id)
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.taskService.findOne(id)
    }

    @Post()
    create(@Body() data: CreateTaskDto) {
        console.log("Req data: ", data)
        return this.taskService.create(data);
    }

    @Delete(':id')
    delete(@Param('id', ParseIntPipe) id: number) {
        return this.taskService.delete(id)
    }

    @Put(':id')
    update(@Param('id', ParseIntPipe) id: number, updateData: UpdateTaskDto) {
        return this.taskService.update(id, updateData)
    }

    // File handling Practice
    @Post('upload')
    @Public()
    @UseInterceptors(FileInterceptor('file'))
    uploadFile(@UploadedFile(new FileSizeLimiter()) file: Express.Multer.File) {
        console.log(file)
        return file.path
    }

    @Post('upload/2')
    @UseInterceptors(FileInterceptor('file'))
    @Public()
    uploadFile2(@UploadedFile(new ParseFilePipe({
        validators: [
            new MaxFileSizeValidator({ maxSize: 3 * 10 ** 6 }),
            new FileTypeValidator({ fileType: 'jpeg' })
        ]
    })) file: Express.Multer.File) {
        console.log('Second function to upload file')
        return {file: file.originalname}
    }

    @Post('upload/3')
    @UseInterceptors(FileInterceptor('file'))
    @Public()
    uploadFile3(@UploadedFile(new ParseFilePipeBuilder()
        .addFileTypeValidator({ fileType: 'mp3' })
        .addMaxSizeValidator({ maxSize: 3000000 })
        .build({
            errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
            fileIsRequired: false
        }))
        file: Express.Multer.File) {
        return {
            file: file.originalname ?? "There was no file uploaded"
        }
    }

    // array of files
    @Post('upload/array')
    @Public()
    @UseInterceptors(FilesInterceptor('files', 5))
    uploadFiles(@UploadedFiles() files: Array<Express.Multer.File>) {
        console.log(files)
        return {
            message: `${files.length} files ${files.length > 1 ? 'have' : 'has'} been uploaded`
        }
    }

    // multiple files
    @Post('upload/multiple')
    @Public()
    @UseInterceptors(FileFieldsInterceptor([
        {name: 'photo', maxCount: 1},
        {name: 'file', maxCount: 1}
    ]))
    uploadMultipleFiles(@UploadedFiles() files: {photo?: Express.Multer.File[], file?: Express.Multer.File[]}) {
        console.log(files)
        return {message: "MUltiple files uploaded"}
    }
}
