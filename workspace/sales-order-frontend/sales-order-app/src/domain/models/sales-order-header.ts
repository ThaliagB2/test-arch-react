import { CustomerModel, CustomerResponse } from './customer'
import { SalesOrderItemModel, SalesOrderItemResponse } from './sales-order-item'

export type SalesOrderStatus = 'COMPLETED' | 'PENDING' | 'REJECTED'

export type SalesOrderHeaderProps = {
    id: string
    totalAmount: number
    status: SalesOrderStatus
    customer: CustomerModel
    items: SalesOrderItemModel[]
    createdAt: string
    createdBy: string
    modifiedAt: string
    modifiedBy: string
}

export type SalesOrderHeaderResponse = {
    id: string
    totalAmount: string | number
    status_id?: string
    status?: { id: string; description?: string }
    customer?: CustomerResponse | null
    items?: SalesOrderItemResponse[]
    createdAt?: string
    createdBy?: string
    modifiedAt?: string
    modifiedBy?: string
}

export class SalesOrderHeaderModel {
    constructor(private props: SalesOrderHeaderProps) {}

    public static with(props: SalesOrderHeaderProps): SalesOrderHeaderModel {
        return new SalesOrderHeaderModel(props)
    }

    public static from(raw: SalesOrderHeaderResponse): SalesOrderHeaderModel {
        return new SalesOrderHeaderModel({
            id: raw.id,
            totalAmount: Number(raw.totalAmount ?? 0),
            status: (raw.status_id ?? raw.status?.id ?? 'PENDING') as SalesOrderStatus,
            customer: raw.customer
                ? CustomerModel.from(raw.customer)
                : CustomerModel.with({ id: '', firstName: '', lastName: '', email: '' }),
            items: (raw.items ?? []).map(SalesOrderItemModel.from),
            createdAt: raw.createdAt ?? '',
            createdBy: raw.createdBy ?? '',
            modifiedAt: raw.modifiedAt ?? '',
            modifiedBy: raw.modifiedBy ?? '',
        })
    }

    public static fromList(raw: SalesOrderHeaderResponse[]): SalesOrderHeaderModel[] {
        return raw.map(SalesOrderHeaderModel.from)
    }

    public get id(): string { 
        return this.props.id;
    }

    public get totalAmount(): number { 
        return this.props.totalAmount;
    }

    public get status(): SalesOrderStatus { 
        return this.props.status;
    }

    public get customer(): CustomerModel { 
        return this.props.customer;
    }

    public get items(): SalesOrderItemModel[] { 
        return this.props.items;
    }

    public get createdAt(): string { 
        return this.props.createdAt;
    }

    public get createdBy(): string { 
        return this.props.createdBy;
    }

    public get modifiedAt(): string { 
        return this.props.modifiedAt;
    }

    public get modifiedBy(): string { 
        return this.props.modifiedBy;
    }

    public toObject(): SalesOrderHeaderProps {
        return { ...this.props }
    }
}
