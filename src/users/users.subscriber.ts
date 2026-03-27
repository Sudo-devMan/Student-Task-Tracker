import { DataSource, EventSubscriber, EntitySubscriberInterface, InsertEvent } from "typeorm";
import { User } from "./entities/user.entity";

@EventSubscriber()
export class UserSubscriber implements EntitySubscriberInterface<User> {
    constructor(dataSource: DataSource) {
        dataSource.subscribers.push(this)
    }

    listenTo() {
        return User
    }

    beforeInsert(event: InsertEvent<User>) {
        console.log('ENTITY BEFORE INSERT: ', event.entity)
    }
}
