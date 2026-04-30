import { Either } from '@sweet-monads/either'

import { AbstractError } from '../../errors/abstract-error'
import { SalesOrderHeaderModel } from '../../models/sales-order-header'

export interface LoadSalesOrders {
    execute(): Promise<LoadSalesOrders.Result>
}

export namespace LoadSalesOrders {
    export type Result = Either<AbstractError, SalesOrderHeaderModel[]>
}
