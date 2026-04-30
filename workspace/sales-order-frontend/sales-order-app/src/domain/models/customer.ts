export type CustomerProps = {
    id: string
    firstName: string
    lastName: string
    email: string
}

export type CustomerResponse = {
    id: string
    firstName: string
    lastName: string
    email: string
}

export class CustomerModel {
    constructor(private props: CustomerProps) {}
    
    public static with(props: CustomerProps): CustomerModel {
        return new CustomerModel(props)
    }

    public static from(raw: CustomerResponse): CustomerModel {
        return new CustomerModel({
            id: raw.id,
            firstName: raw.firstName,
            lastName: raw.lastName,
            email: raw.email,
        })
    }

    public static fromList(raw: CustomerResponse[]): CustomerModel[] {
        return raw.map(CustomerModel.from)
    }

    public get id(): string {
        return this.props.id;
    }

    public get firstName(): string {
        return this.props.firstName;
    }

    public get lastName(): string {
        return this.props.lastName;
    }

    public get email(): string {
        return this.props.email;
    }

    public toObject(): CustomerProps {
        return { ...this.props }
    }
}
