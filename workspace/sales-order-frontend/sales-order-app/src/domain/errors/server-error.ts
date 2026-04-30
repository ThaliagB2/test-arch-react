import { AbstractError } from './abstract-error'

export class ServerError extends AbstractError {
    readonly code = 500

    constructor(message = 'Erro interno do servidor') {
        super(message)
    }
}
