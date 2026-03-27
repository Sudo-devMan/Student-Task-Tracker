import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Record } from './auth.dto';
import { AuthGuard } from './auth.guard';
import { Public } from './auth.decorator';
import { UsersService } from 'src/users/users.service';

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
}
