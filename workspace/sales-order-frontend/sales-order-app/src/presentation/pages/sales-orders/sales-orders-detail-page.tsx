import React from 'react'
import { useParams } from 'react-router-dom'
import { Box, Typography, Paper, Grid } from '@mui/material'

import { formatCurrency } from '@/shared/utils/format-currency'
import { formatDate } from '@/shared/utils/format-date'
import { formatStatusLabel } from '@/shared/utils/format-status-label'
import i18n from '@/infra/i18n'
import { SalesOrdersController } from '@/presentation/controllers/sales-orders/sales-orders-controller'
import { SalesOrderDetailTable } from './components/tables/sales-order-detail-table'
import { useSalesOrderDetail } from '@/presentation/hooks/sales-orders/use-sales-order-detail'
import { Loader, ErrorMessage, StatusBadge } from '@/presentation/components'

type Props = {
    controller: SalesOrdersController
}

export const SalesOrderDetailPage: React.FC<Props> = ({ controller }) => {
    const { id = '' } = useParams()
    const { salesOrder, isLoading, error, reload } = useSalesOrderDetail(controller, id)

    if (isLoading) return <Loader />
    if (error) return <ErrorMessage error={error.message} reload={reload} />
    if (!salesOrder) return null

    return (
        <Box>
            <Typography variant="h5" mb={3}>{i18n.translate('salesOrders.detail.title')}</Typography>

            <Paper sx={{ p: 3, mb: 3 }}>
                <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="caption" color="text.secondary">{i18n.translate('salesOrders.columns.customer')}</Typography>
                        <Typography>{`${salesOrder.customer.firstName} ${salesOrder.customer.lastName}`}</Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="caption" color="text.secondary">{i18n.translate('salesOrders.columns.totalAmount')}</Typography>
                        <Typography>{formatCurrency(salesOrder.totalAmount)}</Typography>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="caption" color="text.secondary">{i18n.translate('salesOrders.columns.status')}</Typography>
                        <Box mt={0.5}>
                            <StatusBadge variant={salesOrder.status} label={formatStatusLabel(salesOrder.status)} />
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                        <Typography variant="caption" color="text.secondary">{i18n.translate('salesOrders.columns.createdAt')}</Typography>
                        <Typography>{formatDate(salesOrder.createdAt)}</Typography>
                    </Grid>
                </Grid>
            </Paper>

            <Typography variant="h6" mb={2}>{i18n.translate('salesOrders.detail.items')}</Typography>
            <SalesOrderDetailTable items={salesOrder.items} />
        </Box>
    )
}
