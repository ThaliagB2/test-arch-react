import { Either } from '@sweet-monads/either'

import { AbstractError } from '../../errors/abstract-error'
import { SalesOrderHeaderModel } from '../../models/sales-order-header'

export interface LoadSalesOrderById {
    execute(id: string): Promise<LoadSalesOrderById.Result>
}

export namespace LoadSalesOrderById {
    export type Result = Either<AbstractError, SalesOrderHeaderModel>
}
