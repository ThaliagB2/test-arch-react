import { Either } from '@sweet-monads/either'

import { AbstractError } from '../../errors/abstract-error'
import { CustomerModel } from '../../models/customer'

export interface LoadCustomers {
    execute(): Promise<LoadCustomers.Result>
}

export namespace LoadCustomers {
    export type Result = Either<AbstractError, CustomerModel[]>
}
