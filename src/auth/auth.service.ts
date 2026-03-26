import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) {}

    async signIn(username: string, pass: string) {
        const user = await this.usersService.findOne(username)

        if (user?.password !== pass) {
            throw new UnauthorizedException('Incorrect password!')
        }

        const payload = {sub: user.userId, username: user.username}

        return {
            access_token: await this.jwtService.signAsync(payload)
        }
    }
}


// The below class was used to lock in the logic into the mind
@Injectable()
class MyAuthService {
    constructor(
        private usersService: UsersService,
        private jwtService: JwtService
    ) {}

    async signIn(username: string, pass: string) {
        const user = await this.usersService.findOne(username)

        if (user?.password !== pass) {
            throw new UnauthorizedException()
        }

        const payload = { sub: user.userId, username: user.username }

        return {
            access_token: await this.jwtService.signAsync(payload)
        }
    }
}
