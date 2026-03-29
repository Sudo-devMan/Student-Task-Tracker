import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Task } from "./task.entity";

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column({nullable: true})
    firstName: string

    @Column({nullable: true})
    lastName: string

    @Column()
    password: string

    @Column({ unique: true })
    username: string

    @Column()
    email: string

    @Column({ default: true, nullable: true })
    isActive: boolean

    @OneToMany(() => Task, (task) => task.user)
    tasks: Task[]
}
