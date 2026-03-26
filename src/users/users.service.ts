import { Injectable } from '@nestjs/common';

export type User = {
    userId: string,
    username: string,
    password: string
}

@Injectable()
export class UsersService {
    private users: User[] = [
        {
            userId: 'tgfA-dsjg-sjss',
            username: 'Tracy',
            password: 'my-password'
        },
        {
            userId: 'ygdd-SNnK-rUQp',
            username: 'Derren',
            password: 'mavusana'
        }
    ]

    async findOne(username: string): Promise<User| undefined> {
        return this.users.find(user => user.username === username)
    }
}
