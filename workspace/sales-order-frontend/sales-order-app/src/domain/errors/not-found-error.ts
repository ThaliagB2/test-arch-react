import { AbstractError } from './abstract-error'

export class NotFoundError extends AbstractError {
    readonly code = 404

    constructor(message = 'Recurso não encontrado') {
        super(message)
    }
}
