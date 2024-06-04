type CartItem = {
    productId: string;
    quantity: number;
};

export class CartService {
    private static readonly CART_KEY = "cart";

    public static addItemToCart(productId: string, quantity: number): void {
        const cart: CartItem[] = this.getCartItems();
        const existingItem: CartItem | undefined = cart.find(
            (item: CartItem) => item.productId === productId
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ productId, quantity });
        }

        localStorage.setItem(this.CART_KEY, JSON.stringify(cart));
    }

    public static getCartItems(): CartItem[] {
        const cartJson: string | null = localStorage.getItem(this.CART_KEY);
        if (cartJson) {
            return JSON.parse(cartJson);
        }
        return [];
    }

    public static removeItem(productId: string): void {
        const cartItems: CartItem[] = this.getCartItems();
        const updatedCartItems: CartItem[] = cartItems.filter(item => item.productId !== productId);
        localStorage.setItem(this.CART_KEY, JSON.stringify(updatedCartItems));
    }
}
