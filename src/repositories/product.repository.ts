import { Product } from "../models/product";

const products: Product[] = [
    {
        id: "p1",
        name: "Laptop",
        priceInCents: 99900,
        stock: 10
    },
    {
        id: "p2",
        name: "Keyboard",
        priceInCents: 7900,
        stock: 25
    },
    {
        id: "p3",
        name: "Mouse",
        priceInCents: 2900,
        stock: 50
    }
];

export class ProductRepository {

    async findAll(): Promise<Product[]> {
        return [...products];
    }

    async findById(id: string): Promise<Product | undefined> {
        return products.find(product => product.id === id);
    }
}
