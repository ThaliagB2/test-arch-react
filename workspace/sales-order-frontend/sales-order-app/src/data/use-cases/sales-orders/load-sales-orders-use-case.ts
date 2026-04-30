import { left, right } from '@sweet-monads/either'

import { AbstractError } from '@/domain/errors/abstract-error'
import { LoadSalesOrders } from '@/domain/use-cases/sales-orders/load-sales-orders'
import { SalesOrderRepository } from '@/domain/repositories/sales-order-repository'

export class LoadSalesOrdersUseCase implements LoadSalesOrders {
    constructor(private readonly repository: SalesOrderRepository) {}

    async execute(): Promise<LoadSalesOrders.Result> {
        try {
            return right(await this.repository.findAll())
        } catch (error) {
            return left(error as AbstractError)
        }
    }
}
