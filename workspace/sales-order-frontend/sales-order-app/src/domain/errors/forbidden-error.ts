import { AbstractError } from './abstract-error'

export class ForbiddenError extends AbstractError {
    readonly code = 403

    constructor(message = 'Acesso não autorizado') {
        super(message)
    }
}
