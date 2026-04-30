import { left, right } from '@sweet-monads/either'

import { CloneSalesOrder } from '@/domain/use-cases/sales-orders/clone-sales-order'
import { SalesOrderRepository } from '@/domain/repositories/sales-order-repository'
import { AbstractError } from '@/domain/errors/abstract-error'

export class CloneSalesOrderUseCase implements CloneSalesOrder {
    constructor(private readonly repository: SalesOrderRepository) {}

    async execute(id: string): Promise<CloneSalesOrder.Result> {
        try {
            await this.repository.clone(id)
            return right(true)
        } catch (error) {
            return left(error as AbstractError)
        }
    }
}
