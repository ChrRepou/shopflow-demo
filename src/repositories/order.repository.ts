import { Order } from "../models/order";

export class OrderRepository {

    private orders: Order[] = [];

    async save(order: Order): Promise<Order> {
        this.orders.push(order);
        return order;
    }

    async findAll(): Promise<Order[]> {
        return [...this.orders];
    }
}
