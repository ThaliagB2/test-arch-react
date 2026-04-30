import React from 'react'
import { Chip } from '@mui/material'

import { SalesOrderStatus } from '@/domain/models/sales-order-header'

type Variant = SalesOrderStatus | string

const COLOR_MAP: Record<string, 'default' | 'warning' | 'success' | 'error'> = {
    PENDING: 'warning',
    COMPLETED: 'success',
    REJECTED: 'error',
}

type Props = {
    variant: Variant
    label: string
}

export const StatusBadge: React.FC<Props> = ({ variant, label }) => {
    return (
        <Chip
            label={label}
            color={COLOR_MAP[variant] ?? 'default'}
            size="small"
        />
    )
}
