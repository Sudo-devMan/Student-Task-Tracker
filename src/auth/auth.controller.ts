import { Body, Controller, Delete, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Record } from './auth.dto';
import { AuthGuard } from './auth.guard';
import { Public } from './auth.decorator';
import { UsersService } from 'src/users/users.service';
import { GetUser } from 'src/users/req-user.decorator';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService, private usersService: UsersService) {}

    @Post('signin')
    @Public()
    signIn(@Body() signInDto: Record<string, any>) {
        return this.authService.signIn(signInDto.username, signInDto.password)
    }

    @Get('profile')
    getProfile(@Request() request) {
        return request.user
    }

    @Get('test-public')
    testPublic() {
        return {
            message: "Welcome to My API"
        }
    }

    @Post('signup')
    @Public()
    signUp(@Body() data: Record<string, any>) {
        return this.usersService.signUp(data)
    }

    @Delete('delete-user')
    remove(@GetUser() user: any) {
        return this.usersService.delete(+user.id)
    }

    // TODO: Add user roles and only admins can access this endpoint
    @Get('users')
    @Public()
    findAll() {
        return this.usersService.findAll()
    }
}
