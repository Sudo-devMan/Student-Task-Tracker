import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Record } from './auth.dto';
import { AuthGuard } from './auth.guard';
import { Public } from './auth.decorator';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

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
}
