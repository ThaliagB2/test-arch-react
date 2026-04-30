import { useState, useCallback, useEffect } from 'react'

import { AbstractError } from '@/domain/errors/abstract-error'
import { SalesOrdersController } from '@/presentation/controllers/sales-orders/sales-orders-controller'
import { SalesOrderHeaderModel } from '@/domain/models/sales-order-header'

type State = {
    salesOrder: SalesOrderHeaderModel | null
    isLoading: boolean
    error: AbstractError | null
}

export const useSalesOrderDetail = (controller: SalesOrdersController, id: string) => {
    const [state, setState] = useState<State>({
        salesOrder: null,
        isLoading: true,
        error: null,
    })

    const load = useCallback(async () => {
        if (!id) return
        setState(prev => ({ ...prev, isLoading: true, error: null }))
        const result = await controller.loadById(id)
        result.fold(
            error => setState({ salesOrder: null, isLoading: false, error }),
            salesOrder => setState({ salesOrder, isLoading: false, error: null }),
        )
    }, [controller, id])

    useEffect(() => { load() }, [load])

    return { ...state, reload: load }
}
