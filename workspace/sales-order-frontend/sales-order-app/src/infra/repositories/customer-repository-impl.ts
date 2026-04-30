import { CustomerRepository } from '@/domain/repositories/customer-repository'
import { HttpClient } from '@/domain/protocols/http-client'
import { CustomerModel, CustomerResponse } from '@/domain/models/customer'

const BASE_URL = '/sales-order/Customers'

export class CustomerRepositoryImpl implements CustomerRepository {
    constructor(private readonly httpClient: HttpClient) {}

    async findAll(): Promise<CustomerModel[]> {
        const response = await this.httpClient.request<{ value: CustomerResponse[] }>({
            url: BASE_URL,
            method: 'GET',
        })
        return CustomerModel.fromList(response.body.value)
    }
}
