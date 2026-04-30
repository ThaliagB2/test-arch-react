import { FetchHttpClient } from '@/infra/http/fetch-http-client'
import { makeLoadSalesOrders } from '../use-cases/load-sales-orders'
import { makeLoadSalesOrderById } from '../use-cases/load-sales-order-by-id'
import { makeCloneSalesOrder } from '../use-cases/clone-sales-order'
import { SalesOrdersController } from '@/presentation/controllers/sales-orders/sales-orders-controller'

export const makeSalesOrdersController = (httpClient: FetchHttpClient): SalesOrdersController => {
    return new SalesOrdersController(
        makeLoadSalesOrders(httpClient),
        makeLoadSalesOrderById(httpClient),
        makeCloneSalesOrder(httpClient),
    )
}
