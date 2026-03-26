
export enum STATUS {
    pending='pending', inProgress='in-progress', done='done'
}

export enum PRIORITY {
    low='low', medium='medium', high='high'
}

export interface TaskInterface {
    id: string,
    title: string,
    description: string,
    dueDate: Date,
    status: STATUS,
    createdAt: Date,
    priority: PRIORITY
}