import { AbstractError } from '@/domain/errors/abstract-error'
import { BadRequestError } from '@/domain/errors/bad-request-error'
import { ForbiddenError } from '@/domain/errors/forbidden-error'
import { HttpClient } from '@/domain/protocols/http-client'
import { NotFoundError } from '@/domain/errors/not-found-error'
import { ServerError } from '@/domain/errors/server-error'
import { UnauthorizedError } from '@/domain/errors/unauthorized-error'

export class FetchHttpClient implements HttpClient {
    async request<T>(params: HttpClient.Request): Promise<HttpClient.Response<T>> {
        let response: Response

        try {
            response = await fetch(params.url, {
                method: params.method,
                headers: {
                    'Content-Type': 'application/json',
                    ...params.headers,
                },
                body: params.body ? JSON.stringify(params.body) : undefined,
            })
        } catch {
            throw new ServerError('Erro ao conectar com o servidor')
        }

        const body = await response.json().catch(() => null)

        if (!response.ok) {
            throw this.mapError(response.status, body)
        }

        return { statusCode: response.status, body: body as T }
    }

    private mapError(status: number, body: unknown): AbstractError {
        const message = this.extractMessage(body)
        switch (status) {
            case 400: return new BadRequestError(message)
            case 401: return new UnauthorizedError(message)
            case 403: return new ForbiddenError(message)
            case 404: return new NotFoundError(message)
            default: return new ServerError(message)
        }
    }

    private extractMessage(body: unknown): string | undefined {
        if (body && typeof body === 'object') {
            const err = (body as Record<string, unknown>).error
            if (err && typeof err === 'object') {
                const msg = (err as Record<string, unknown>).message
                return typeof msg === 'string' ? msg : undefined
            }
        }
        return undefined
    }
}
