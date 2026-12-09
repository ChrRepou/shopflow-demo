import { CheckoutService } from "../services/checkout.service";

interface CheckoutRequest {
    authenticatedUserId: string;
    body: {
        userId: string;
        items: {
            productId: string;
            quantity: number;
        }[];
        totalInCents: number;
    };
}

export class CheckoutController {

    constructor(
        private checkoutService: CheckoutService
    ) {}

    async checkout(request: CheckoutRequest) {

        const order =
            await this.checkoutService.createOrder(
                request.body.userId,
                request.body.items,
                request.body.totalInCents
            );

        return {
            status: 201,
            data: order
        };
    }
}
