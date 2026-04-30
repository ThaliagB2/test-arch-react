import { AbstractError } from './abstract-error'

export class BadRequestError extends AbstractError {
    readonly code = 400

    constructor(message = 'Requisição inválida') {
        super(message)
    }
}
