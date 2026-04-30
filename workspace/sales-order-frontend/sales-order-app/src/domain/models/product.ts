export type ProductProps = {
    id: string
    name: string
    price: number
    stock: number
}

export type ProductResponse = {
    id: string
    name: string
    price: string | number
    stock: number
}

export class ProductModel {
    constructor(private props: ProductProps) {}

    public static with(props: ProductProps): ProductModel {
        return new ProductModel(props)
    }

    public static from(raw: ProductResponse): ProductModel {
        return new ProductModel({
            id: raw.id,
            name: raw.name,
            price: Number(raw.price ?? 0),
            stock: raw.stock,
        })
    }

    public get id(): string { 
        return this.props.id;
    }

    public get name(): string {
        return this.props.name;
    }

    public get price(): number {
        return this.props.price;
    }

    public get stock(): number {
        return this.props.stock;
    }

    public toObject(): ProductProps {
        return { ...this.props }
    }
}
