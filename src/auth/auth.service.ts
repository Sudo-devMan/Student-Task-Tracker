import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) {}

    async signIn(username: string, pass: string) {
        const user = await this.usersService.findOne(username)

        if (!user) 
            throw new NotFoundException('Username does not exist')
        if (user.password !== pass) 
            throw new UnauthorizedException('Incorrect password')

        const payload = {id: user.id, username: user.username, isActive: user.isActive}

        return {
            access_token: await this.jwtService.signAsync(payload)
        }
    }
}

// BASIC FLOW:
// 1. Inject user service and jwt service
// 2. Use useer service to get the user with the specified username
// 3. Check if the user is not null (if it exists)
// 4. Compare the request password with the user password
// 5. create a payload object which you will sign into a jwt access token and return it
