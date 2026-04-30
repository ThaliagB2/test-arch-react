import React, { useMemo } from 'react'
import { FetchHttpClient } from '@/infra/http/fetch-http-client'
import { makeSalesOrdersController } from '../controllers/sales-orders-controller'
import { SalesOrderDetailPage } from '@/presentation/pages/sales-orders/sales-orders-detail-page'

const httpClient = new FetchHttpClient()

export const SalesOrderDetailPageFactory: React.FC = () => {
    const controller = useMemo(() => makeSalesOrdersController(httpClient), [])
    return <SalesOrderDetailPage controller={controller} />
}
