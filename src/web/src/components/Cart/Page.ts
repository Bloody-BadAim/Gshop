import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ProductService } from "../../services/ProductService";
import { CartService } from "../../services/CartService";

interface CartItem {
    productId: string;
    quantity: number;
    product?: any;
}

@customElement("cart-page")
export class CartPage extends LitElement {
    @property({ type: Array })
    private cartItems: CartItem[] = [];

    @property({ type: Boolean })
    private isLoading: boolean = true;

    private productService: ProductService = new ProductService();

    public async connectedCallback(): Promise<void> {
        super.connectedCallback();
        await this.fetchCartItems();
    }

    private async fetchCartItems(): Promise<void> {
        this.isLoading = true;
        const items: { productId: string; quantity: number }[] = CartService.getCartItems();
        const productPromises: Promise<CartItem>[] = items.map(async (item: { productId: string; quantity: number }): Promise<CartItem> => {
            const product: any = await this.productService.getProduct(Number(item.productId));
            product.imageUrl = `../../public/assets/productPhotos/${product.id}.png`;
            return { ...item, product };
        });

        this.cartItems = await Promise.all(productPromises);
        this.isLoading = false;
    }

    private handleDelete(productId: string): void {
        CartService.removeItem(productId);
        this.cartItems = this.cartItems.filter((item: CartItem) => item.productId !== productId);
    }

    private handleQuantityChange(productId: string, newQuantity: number): void {
        if (newQuantity <= 0) {
            this.handleDelete(productId);
        } else {
            CartService.updateItemQuantity(productId, newQuantity);
            this.cartItems = this.cartItems.map((item: CartItem) =>
                item.productId === productId ? { ...item, quantity: newQuantity } : item
            );
        }
    }

    public static styles = css`
        :host {
            display: block;
            padding: 16px;
            font-family: Arial, sans-serif;
        }

        a {
            color: inherit;
            text-decoration: none;
        }

        .navlinks {
            color: #666666;
            cursor: pointer;
        }

        .navlinks ion-icon {
            font-size: large;
            margin-left: 1px;
            vertical-align: middle;
        }

        #navlink {
            color: #9e9e9e;
        }

        .container {
            max-width: 1440px;
            min-height: 100vh;
            margin: auto;
            display: flex;
            flex-direction: column;
        }

        .heading {
            font-size: 28px;
            font-weight: 600;
            color: #373E98;
            border-bottom: 1px solid #F0EEED;
            padding: 20px 60px;
            display: flex;
            align-items: center;
            gap: 20px;
        }

        .heading ion-icon {
            font-size: 40px;
            color: #FFC633;
        }

        .main-content {
            display: flex;
            flex-wrap: wrap;
            padding: 20px 60px;
            gap: 20px;
        }

        .check-out,
        .order-summary {
            padding: 20px;
            border: 1px solid #E0E0E0;
            border-radius: 8px;
            background-color: #FFFFFF;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            flex: 1;
            margin-bottom: 20px;
        }

        .check-out {
            flex: 1;
        }

        .order-summary {
            max-width: 600px;
            max-height: 400px;
        }

        .product-card {
            display: flex;
            align-items: center;
            border-bottom: 1px solid #E0E0E0;
            padding: 20px;
        }

        .product-card .card {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
        }

        .product-card .img-box {
            margin-right: 20px;
        }

        .product-card .detail {
            flex: 1;
            display: flex;
            flex-direction: column;
        }

        .product-card .price {
            margin-top: 8px;
            font-weight: bold;
        }

        .product-card .product-qty {
            display: flex;
            align-items: center;
            justify-content: flex-end;
            flex: 1;
        }

        .product-card #product-delete-btn {
            align-self: flex-start;
            border: none;
            background: none;
            color: crimson;
            font-size: larger;
            cursor: pointer;
        }

        .product-description {
            font-weight: lighter;
            font-size: smaller;
        }

        .big-btn {
            background-color: #f0f0f0;
            padding: 8px;
            border-radius: 62px;
        }

        #increment,
        #decrement {
            border: none;
            background: none;
            cursor: pointer;
        }

        .amount {
            color: #666666;
        }

        .total {
            color: black;
            margin-bottom: 15px;
        }

        .money-amount {
            color: black;
            display: flex;
            align-items: center;
            justify-content: flex-end;
        }

        #discount {
            color: crimson;
        }

        .btn-checkout {
            padding: 20px 40%;
            background-color: #373E98;
            color: #FFC633;
            border: none;
            border-radius: 62px;
            cursor: pointer;
        }

        .btn-checkout ion-icon {
            font-size: large;
            margin-left: 1px;
            vertical-align: middle;
        }

        .input-default {
            padding: 10px 25%;
            border: 1px solid;
            border-radius: 62px;
        }

        .btn-outline {
            padding: 10px 10%;
            background-color: #373E98;
            color: #FFC633;
            border: none;
            border-radius: 62px;
            cursor: pointer;
        }

        .shipping {
            border-bottom: 1px solid #E0E0E0;
        }

/* Responsivenesss */
@media only screen and (max-width: 768px) {
    .main-content {
        flex-direction: column; 
    }

    .product-card {
        border-bottom: none; 
    }

    .product-card #product-delete-btn {
        align-self: flex-end; 
    }
}

    
    `;

    protected render(): TemplateResult {
        return html`
        <div class="navlinks">
        <a href="./" id="navlink">Home</a> <ion-icon name="chevron-forward-outline"></ion-icon> Cart
    </div>

    <main class="container">
        <h1 class="heading">
            <ion-icon name="cart-outline"></ion-icon>
            Shopping Cart
        </h1>

        <div class="main-content">
            <section class="check-out">
                <h2 class="section-heading">Your Items</h2>
                <!---------dit deleten na review---------->
                <div class="product-card">
                    <div class="card">

                        <div class="img-box">
                            <img src="./LucaStars tote F1.jpeg" alt="LucaStars Tote" width="80px" class="product-img">
                        </div>

                        <div class="detail">

                            <h4 class="product-name">LucaStars Tote</h4>

                            <div class="product-description">Color: White</div>
                            <div class="product-description">Size: Large</div>

                            <div class="price">
                                <span id="price">€12,00</span>


                            </div>

                            <div class="wrapper">

                                <div class="product-qty">
                                    <div class="big-btn">
                                    <button id="decrement">
                                        <ion-icon name="remove-outline"></ion-icon>
                                    </button>

                                    <span id="quantity">1</span>

                                    <button id="increment">
                                        <ion-icon name="add-outline"></ion-icon>
                                    </button>
                                </div>

                                    
                                </div>
                            </div>
                        </div>

                        <button id="product-delete-btn">
                            <ion-icon name="trash-outline"></ion-icon>
                        </button>

                    </div>
                </div>

                <div class="product-card">
                    <div class="card">

                        <div class="img-box">
                            <img src="./LucaStars cup.jpeg" alt="LucaStars Mug" width="80px" class="product-img">
                        </div>

                        <div class="detail">

                            <h4 class="product-name">LucaStars Mug</h4>

                            <div class="product-description">Color: White</div>
                            <div class="product-description">Size: Large</div>

                            <div class="price">
                                <span id="price"> €9,00</span>
                            </div>

                            <div class="wrapper">

                                <div class="product-qty">
                                <div class="big-btn">
                                    <button id="decrement">
                                        <ion-icon name="remove-outline"></ion-icon>
                                    </button>

                                    <span id="quantity">1</span>

                                    <button id="increment">
                                        <ion-icon name="add-outline"></ion-icon>
                                    </button>
                                    </div>

                                </div>
                            </div>
                        </div>

                        <button id="product-delete-btn">
                            <ion-icon name="trash-outline"></ion-icon>
                        </button>

                    </div>
                </div>

            </section>

            <section class="order-summary">
                <!---------dit semi deleten na review---------->

                <h2 class="section-heading">Order Summary</h2>
                <div class="wrapper">

                    <div class="amount">

                        <div class="subtotal">
                            <span>Subtotal</span> <span class="money-amount">€21,00</span>
                        </div>

                        <div class="subtotal">
                            <span>Discount (20%)</span> <span class="money-amount" id="discount">- €4,20</span>
                        </div>

                        <div class="shipping">

                            <span>Shipping</span> <span class="money-amount">€3,95</span>
                        </div>

                        <div class="total">

                            <span>Total</span> <span class="money-amount">€20,75</span>
                        </div>
                        
                        <div class="=wrapper-flex">
                            <input type="text" class="input-default" placeholder="Add promo code" >
                            <button class="btn-outline">Apply</button>
                        </div>
                    </div>
                    <br>
                    <button class="btn-checkout">Go to Checkout <ion-icon id="arrow-btn" name="arrow-forward-outline"></ion-icon></button>

                </div>
            </section>
        </div>
    </main>
        `;
    }
}
