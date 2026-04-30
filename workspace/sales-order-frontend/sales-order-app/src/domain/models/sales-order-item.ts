import { ProductModel, ProductResponse } from './product'

export type SalesOrderItemProps = {
    id: string
    quantity: number
    price: number
    product: ProductModel
}

export type SalesOrderItemResponse = {
    id: string
    quantity: number
    price: string | number
    product?: ProductResponse | null
}

export class SalesOrderItemModel {
    constructor(private props: SalesOrderItemProps) {}

    public static with(props: SalesOrderItemProps): SalesOrderItemModel {
        return new SalesOrderItemModel(props)
    }

    public static from(raw: SalesOrderItemResponse): SalesOrderItemModel {
        return new SalesOrderItemModel({
            id: raw.id,
            quantity: raw.quantity,
            price: Number(raw.price ?? 0),
            product: raw.product
                ? ProductModel.from(raw.product)
                : ProductModel.with({ id: '', name: '', price: 0, stock: 0 }),
        })
    }

    public get id(): string {
        return this.props.id;
    }

    public get quantity(): number {
        return this.props.quantity;
    }

    public get price(): number {
        return this.props.price;
    }

    public get product(): ProductModel {
        return this.props.product;
    }

    public toObject(): SalesOrderItemProps {
        return { ...this.props }
    }
}
