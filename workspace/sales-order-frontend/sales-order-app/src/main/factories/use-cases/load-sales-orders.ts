import { FetchHttpClient } from '@/infra/http/fetch-http-client'
import { SalesOrderRepositoryImpl } from '@/infra/repositories/sales-order-repository-impl'
import { LoadSalesOrdersUseCase } from '@/data/use-cases/sales-orders/load-sales-orders-use-case'

export const makeLoadSalesOrders = (httpClient: FetchHttpClient) => {
    const repository = new SalesOrderRepositoryImpl(httpClient)
    return new LoadSalesOrdersUseCase(repository)
}
