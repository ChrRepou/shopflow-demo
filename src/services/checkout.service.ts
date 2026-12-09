import { Order, OrderItem } from "../models/order";
import { ProductRepository } from "../repositories/product.repository";
import { OrderRepository } from "../repositories/order.repository";

export class CheckoutService {

    constructor(
        private productRepository: ProductRepository,
        private orderRepository: OrderRepository
    ) {}

    async createOrder(
        userId: string,
        items: OrderItem[],
        totalInCents: number
    ): Promise<Order> {

        for (const item of items) {

            const products =
                await this.productRepository.findAll();

            const product = products.find(
                p => p.id === item.productId
            );

            if (product!.stock < item.quantity) {
                throw new Error("Insufficient stock");
            }
        }

        const order: Order = {
            id: Date.now().toString(),
            userId,
            items,
            totalInCents,
            createdAt: new Date()
        };

        return this.orderRepository.save(order);
    }
}
