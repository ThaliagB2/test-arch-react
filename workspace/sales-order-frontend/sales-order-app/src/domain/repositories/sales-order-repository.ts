import { SalesOrderHeaderModel } from '../models/sales-order-header'

export interface SalesOrderRepository {
    findAll(): Promise<SalesOrderRepository.FindAll>
    findById(id: string): Promise<SalesOrderRepository.FindById>
    clone(id: string): Promise<void>
}

export namespace SalesOrderRepository {
    export type FindAll = SalesOrderHeaderModel[]
    export type FindById = SalesOrderHeaderModel
}
