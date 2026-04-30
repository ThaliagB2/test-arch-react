import React from 'react'
import { useNavigate } from 'react-router-dom'
import { IconButton, Tooltip } from '@mui/material'
import ContentCopyIcon from '@mui/icons-material/ContentCopy'
import VisibilityIcon from '@mui/icons-material/Visibility'
import { Either } from '@sweet-monads/either'

import { AbstractError } from '@/domain/errors/abstract-error'
import { SalesOrderHeaderModel } from '@/domain/models/sales-order-header'
import { StatusBadge } from '@/presentation/components/status-badge/status-badge'
import { BaseTable, BaseTableColumn } from '@/presentation/components/tables/base-table'
import i18n from '@/infra/i18n'
import { formatCurrency } from '@/shared/utils/format-currency'
import { formatDate } from '@/shared/utils/format-date'
import { formatStatusLabel } from '@/shared/utils/format-status-label'
import { toSalesOrderDetail } from '@/shared/constants/routes'

type Props = {
    salesOrders: SalesOrderHeaderModel[]
    onClone: (id: string) => Promise<Either<AbstractError, boolean>>
}

export const SalesOrderTable: React.FC<Props> = ({ salesOrders, onClone }) => {
    const navigate = useNavigate()

    const columns: BaseTableColumn<SalesOrderHeaderModel>[] = [
        {
            label: i18n.translate('salesOrders.columns.customer'),
            render: order => `${order.customer.firstName} ${order.customer.lastName}`,
        },
        {
            label: i18n.translate('salesOrders.columns.totalAmount'),
            align: 'right',
            render: order => formatCurrency(order.totalAmount),
        },
        {
            label: i18n.translate('salesOrders.columns.status'),
            render: order => <StatusBadge variant={order.status} label={formatStatusLabel(order.status)} />,
        },
        {
            label: i18n.translate('salesOrders.columns.createdAt'),
            render: order => formatDate(order.createdAt),
        },
        {
            label: i18n.translate('common.actions'),
            align: 'center',
            render: order => (
                <>
                    <Tooltip title={i18n.translate('salesOrders.actions.viewDetail')}>
                        <IconButton size="small" onClick={() => navigate(toSalesOrderDetail(order.id))}>
                            <VisibilityIcon fontSize="small" color="primary" />
                        </IconButton>
                    </Tooltip>
                    <Tooltip title={i18n.translate('salesOrders.actions.clone')}>
                        <IconButton size="small" onClick={() => onClone(order.id)}>
                            <ContentCopyIcon fontSize="small" color="secondary" />
                        </IconButton>
                    </Tooltip>
                </>
            ),
        },
    ]

    return (
        <BaseTable
            columns={columns}
            rows={salesOrders}
            keyExtractor={order => order.id}
        />
    )
}
