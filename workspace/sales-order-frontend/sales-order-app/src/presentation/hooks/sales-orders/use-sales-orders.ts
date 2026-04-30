import { useState, useCallback, useEffect } from 'react'

import { AbstractError } from '@/domain/errors/abstract-error'
import { SalesOrdersController } from '@/presentation/controllers/sales-orders/sales-orders-controller'
import { SalesOrderHeaderModel } from '@/domain/models/sales-order-header'

type State = {
    salesOrders: SalesOrderHeaderModel[]
    isLoading: boolean
    error: AbstractError | null
}

export const useSalesOrders = (controller: SalesOrdersController) => {
    const [state, setState] = useState<State>({
        salesOrders: [],
        isLoading: true,
        error: null,
    })

    const load = useCallback(async () => {
        setState(prev => ({ ...prev, isLoading: true, error: null }))
        const result = await controller.load()
        result.fold(
            error => setState({ salesOrders: [], isLoading: false, error }),
            salesOrders => setState({ salesOrders, isLoading: false, error: null }),
        )
    }, [controller])

    const clone = useCallback(async (id: string) => {
        const result = await controller.clone(id)
        if (result.isRight()) await load()
        return result
    }, [controller, load])

    useEffect(() => { load() }, [load])

    return { ...state, reload: load, clone }
}
