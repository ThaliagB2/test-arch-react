import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

import { ROUTES } from '@/shared/constants/routes'
import { SalesOrdersPageFactory } from './factories/pages/sales-orders-page-factory'
import { SalesOrderDetailPageFactory } from './factories/pages/sales-order-detail-page-factory'

export const AppRoutes: React.FC = () => {
    return (
        <Routes>
            <Route path={ROUTES.SALES_ORDERS} element={<SalesOrdersPageFactory />} />
            <Route path={ROUTES.SALES_ORDER_DETAIL} element={<SalesOrderDetailPageFactory />} />
            <Route path="/" element={<Navigate to={ROUTES.SALES_ORDERS} replace />} />
        </Routes>
    )
}
