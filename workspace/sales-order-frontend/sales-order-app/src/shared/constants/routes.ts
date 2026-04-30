export const ROUTES = {
    SALES_ORDERS: '/sales-orders',
    SALES_ORDER_DETAIL: '/sales-orders/:id',
    SETTINGS: '/settings',
} as const

export const toSalesOrderDetail = (id: string) => `/sales-orders/${id}`
