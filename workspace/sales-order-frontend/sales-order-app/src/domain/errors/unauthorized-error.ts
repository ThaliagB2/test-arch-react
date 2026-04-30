import { AbstractError } from './abstract-error'

export class UnauthorizedError extends AbstractError {
    readonly code = 401

    constructor(message = 'Não autenticado') {
        super(message)
    }
}
