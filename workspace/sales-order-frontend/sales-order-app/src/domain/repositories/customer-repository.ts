import { CustomerModel } from '../models/customer'

export interface CustomerRepository {
    findAll(): Promise<CustomerRepository.FindAll>
}

export namespace CustomerRepository {
    export type FindAll = CustomerModel[]
}
