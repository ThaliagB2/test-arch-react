import { FetchHttpClient } from '@/infra/http/fetch-http-client'
import { CustomerRepositoryImpl } from '@/infra/repositories/customer-repository-impl'
import { LoadCustomersUseCase } from '@/data/use-cases/customers/load-customers-use-case'

export const makeLoadCustomers = (httpClient: FetchHttpClient) => {
    const repository = new CustomerRepositoryImpl(httpClient)
    return new LoadCustomersUseCase(repository)
}
