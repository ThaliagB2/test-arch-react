import { Either } from '@sweet-monads/either'

import { AbstractError } from '@/domain/errors/abstract-error'

export interface BaseController {
    handleResult<T>(result: Either<AbstractError, T>): BaseControllerState<T>
}

export type BaseControllerState<T> = {
    data: T | null
    error: string | null
}
