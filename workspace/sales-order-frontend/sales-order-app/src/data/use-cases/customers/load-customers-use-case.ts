import { left, right } from '@sweet-monads/either'

import { CustomerRepository } from '@/domain/repositories/customer-repository'
import { LoadCustomers } from '@/domain/use-cases/customers/load-customers'
import { ServerError } from '@/domain/errors/server-error'

export class LoadCustomersUseCase implements LoadCustomers {
    constructor(private readonly repository: CustomerRepository) {}

    async execute(): Promise<LoadCustomers.Result> {
        try {
            return right(await this.repository.findAll())
        } catch (error) {
            return left(new ServerError(error as string));
        }
    }
}
