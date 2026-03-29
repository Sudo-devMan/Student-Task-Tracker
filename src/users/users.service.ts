import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User) private usersRepo: Repository<User>,
        private dataSource: DataSource
    ) {}

    // this is the long way of creating multiple users
    async createMany(users: User[]) {
        const queryRunner = this.dataSource.createQueryRunner()

        await queryRunner.connect()
        await queryRunner.startTransaction()

        try {
            await queryRunner.manager.save(users[0])
            await queryRunner.manager.save(users[1])

            await queryRunner.commitTransaction()
        } catch(err) {
            await queryRunner.rollbackTransaction()
        } finally {
            await queryRunner.release()
        }
    }

    // this is the short way of creating multiple users
    async createManyu2(users: User[]) {
        await this.dataSource.transaction(async manager => {
            await manager.save(users[0])
            await manager.save(users[1])
        })
    }
    
    findOne(username: string): Promise<User| null> {
        return this.usersRepo.findOneBy({username})
    }

    findAll(): Promise<User[]> {
        return this.usersRepo.find()
    }

    async delete(id: number): Promise<void> {
        await this.usersRepo.delete(id)
    }

    signUp(userData: Partial<User>) {
        const user = this.usersRepo.create(userData)
        return this.usersRepo.save(user)
    }

}
