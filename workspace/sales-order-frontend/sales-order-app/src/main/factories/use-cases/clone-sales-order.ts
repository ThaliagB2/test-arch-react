import { FetchHttpClient } from '@/infra/http/fetch-http-client'
import { SalesOrderRepositoryImpl } from '@/infra/repositories/sales-order-repository-impl'
import { CloneSalesOrderUseCase } from '@/data/use-cases/sales-orders/clone-sales-order-use-case'

export const makeCloneSalesOrder = (httpClient: FetchHttpClient) => {
    const repository = new SalesOrderRepositoryImpl(httpClient)
    return new CloneSalesOrderUseCase(repository)
}
