import { FetchHttpClient } from '@/infra/http/fetch-http-client'
import { SalesOrderRepositoryImpl } from '@/infra/repositories/sales-order-repository-impl'
import { LoadSalesOrderByIdUseCase } from '@/data/use-cases/sales-orders/load-sales-order-by-id-use-case'

export const makeLoadSalesOrderById = (httpClient: FetchHttpClient) => {
    const repository = new SalesOrderRepositoryImpl(httpClient)
    return new LoadSalesOrderByIdUseCase(repository)
}
