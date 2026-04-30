import { Either } from '@sweet-monads/either'

import { AbstractError } from '@/domain/errors/abstract-error'
import { BaseControllerImpl } from '@/presentation/controllers/base'
import { CloneSalesOrder } from '@/domain/use-cases/sales-orders/clone-sales-order'
import { LoadSalesOrders } from '@/domain/use-cases/sales-orders/load-sales-orders'
import { LoadSalesOrderById } from '@/domain/use-cases/sales-orders/load-sales-order-by-id'
import { SalesOrderHeaderModel } from '@/domain/models/sales-order-header'

export class SalesOrdersController extends BaseControllerImpl {
    constructor(
        private readonly loadSalesOrders: LoadSalesOrders,
        private readonly loadSalesOrderById: LoadSalesOrderById,
        private readonly cloneSalesOrder: CloneSalesOrder,
    ) {
        super()
    }

    load(): Promise<Either<AbstractError, SalesOrderHeaderModel[]>> {
        return this.loadSalesOrders.execute()
    }

    loadById(id: string): Promise<Either<AbstractError, SalesOrderHeaderModel>> {
        return this.loadSalesOrderById.execute(id)
    }

    clone(id: string): Promise<Either<AbstractError, boolean>> {
        return this.cloneSalesOrder.execute(id)
    }
}
