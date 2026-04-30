import { Either } from '@sweet-monads/either'

import { AbstractError } from '../../errors/abstract-error'

export interface CloneSalesOrder {
    execute(id: string): Promise<CloneSalesOrder.Result>
}

export namespace CloneSalesOrder {
    export type Result = Either<AbstractError, boolean>
}
