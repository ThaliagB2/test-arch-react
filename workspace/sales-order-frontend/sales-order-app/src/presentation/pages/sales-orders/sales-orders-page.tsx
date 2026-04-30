import React from 'react'
import { Typography, Box } from '@mui/material'

import i18n from '@/infra/i18n'
import { SalesOrdersController } from '@/presentation/controllers/sales-orders/sales-orders-controller'
import { SalesOrderTable } from './components/tables/sales-order-table'
import { useSalesOrders } from '@/presentation/hooks/sales-orders/use-sales-orders'
import { Loader, ErrorMessage } from '@/presentation/components'

type Props = {
    controller: SalesOrdersController
}

export const SalesOrdersPage: React.FC<Props> = ({ controller }) => {
    const { salesOrders, isLoading, error, reload, clone } = useSalesOrders(controller)

    if (isLoading) return <Loader />
    if (error) return <ErrorMessage error={error.message} reload={reload} />

    return (
        <Box>
            <Typography variant="h5" mb={3}>{i18n.translate('salesOrders.title')}</Typography>
            <SalesOrderTable salesOrders={salesOrders} onClone={clone} />
        </Box>
    )
}
