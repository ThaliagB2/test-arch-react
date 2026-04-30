import { SalesOrderStatus } from '@/domain/models/sales-order-header'

const STATUS_LABELS: Record<SalesOrderStatus, string> = {
    PENDING: 'Pendente',
    COMPLETED: 'Concluído',
    REJECTED: 'Rejeitado',
}

export const formatStatusLabel = (status: SalesOrderStatus): string => {
    return STATUS_LABELS[status] ?? status
}
