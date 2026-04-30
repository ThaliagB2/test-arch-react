import { left, right } from '@sweet-monads/either'

import { AbstractError } from '@/domain/errors/abstract-error'
import { LoadSalesOrderById } from '@/domain/use-cases/sales-orders/load-sales-order-by-id'
import { SalesOrderRepository } from '@/domain/repositories/sales-order-repository'

export class LoadSalesOrderByIdUseCase implements LoadSalesOrderById {
    constructor(private readonly repository: SalesOrderRepository) {}

    async execute(id: string): Promise<LoadSalesOrderById.Result> {
        try {
            return right(await this.repository.findById(id))
        } catch (error) {
            return left(error as AbstractError)
        }
    }
}
