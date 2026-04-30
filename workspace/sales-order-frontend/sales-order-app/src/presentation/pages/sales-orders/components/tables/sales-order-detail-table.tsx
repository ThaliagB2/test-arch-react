import React from 'react'

import { SalesOrderItemModel } from '@/domain/models/sales-order-item'
import { BaseTable, BaseTableColumn } from '@/presentation/components/tables/base-table'
import { formatCurrency } from '@/shared/utils/format-currency'
import i18n from '@/infra/i18n'

type Props = {
    items: SalesOrderItemModel[]
}

export const SalesOrderDetailTable: React.FC<Props> = ({ items }) => {
    const columns: BaseTableColumn<SalesOrderItemModel>[] = [
        {
            label: i18n.translate('salesOrders.detail.columns.product'),
            render: item => item.product.name,
        },
        {
            label: i18n.translate('salesOrders.detail.columns.quantity'),
            align: 'right',
            render: item => item.quantity,
        },
        {
            label: i18n.translate('salesOrders.detail.columns.price'),
            align: 'right',
            render: item => formatCurrency(item.price),
        },
        {
            label: i18n.translate('salesOrders.detail.columns.subtotal'),
            align: 'right',
            render: item => formatCurrency(item.price * item.quantity),
        },
    ]

    return (
        <BaseTable
            columns={columns}
            rows={items}
            keyExtractor={item => item.id}
            size="small"
        />
    )
}
