import { Either } from '@sweet-monads/either'

import { AbstractError } from '@/domain/errors/abstract-error'

import { BaseController, BaseControllerState } from './protocols'

export abstract class BaseControllerImpl implements BaseController {
    handleResult<T>(result: Either<AbstractError, T>): BaseControllerState<T> {
        if (result.isLeft()) {
            return {
                data: null,
                error: result.value.message
            }
        }

        return {
            data: result.value,
            error: null
        }
    }
}
