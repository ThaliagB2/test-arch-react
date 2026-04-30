import { HttpClient } from '@/domain/protocols/http-client'
import { SalesOrderRepository } from '@/domain/repositories/sales-order-repository'
import { SalesOrderHeaderResponse, SalesOrderHeaderModel } from '@/domain/models/sales-order-header'

const BASE_URL = '/sales-order/SalesOrderHeaders'
const EXPAND = '$expand=customer,items($expand=product),status'

export class SalesOrderRepositoryImpl implements SalesOrderRepository {
    constructor(private readonly httpClient: HttpClient) {}

    async findAll(): Promise<SalesOrderHeaderModel[]> {
        const response = await this.httpClient.request<{ value: SalesOrderHeaderResponse[] }>({
            url: `${BASE_URL}?${EXPAND}`,
            method: 'GET',
        })
        return SalesOrderHeaderModel.fromList(response.body.value)
    }

    async findById(id: string): Promise<SalesOrderHeaderModel> {
        const response = await this.httpClient.request<SalesOrderHeaderResponse>({
            url: `${BASE_URL}(${id})?${EXPAND}`,
            method: 'GET',
        })
        return SalesOrderHeaderModel.from(response.body)
    }

    async clone(id: string): Promise<void> {
        await this.httpClient.request<Record<string, unknown>>({
            url: `${BASE_URL}(${id})/cloneSalesOrder`,
            method: 'POST',
        })
    }
}
