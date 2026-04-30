import React, { useMemo } from 'react'
import { FetchHttpClient } from '@/infra/http/fetch-http-client'
import { makeSalesOrdersController } from '../controllers/sales-orders-controller'
import { SalesOrdersPage } from '@/presentation/pages/sales-orders/sales-orders-page'

const httpClient = new FetchHttpClient()

export const SalesOrdersPageFactory: React.FC = () => {
    const controller = useMemo(() => makeSalesOrdersController(httpClient), [])
    return <SalesOrdersPage controller={controller} />
}
