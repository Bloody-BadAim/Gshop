import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ProductService } from "../../services/ProductService";
import { CartService } from "../../services/CartService";
import { RouterPage } from "../../utils/RouterPage";
import "./Checkout";

type SwitchPageFunction = (route: RouterPage) => void;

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

    @property({ type: Number })
    private subtotal: number = 0;

    @property({ type: Number })
    private discount: number = 0;

    @property({ type: Number })
    private shipping: number = 3.95;

    @property({ type: String })
    private errorMessage: string = "";

    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    private productService: ProductService = new ProductService();

    public async connectedCallback(): Promise<void> {
        super.connectedCallback();
        await this.fetchCartItems();
    }

    private async fetchCartItems(): Promise<void> {
        this.isLoading = true;
        const items: { productId: string; quantity: number }[] = CartService.getCartItems();
        const productPromises: Promise<CartItem>[] = items.map(async (item) => {
            try {
                const product: any = await this.productService.getProduct(Number(item.productId));
                if (!product) {
                    throw new Error("Product not found");
                }
                product.imageUrl = product.external_product_image_url
                    ? product.external_product_image_url
                    : `../../public/assets/productPhotos/${product.id}.png`;
                return { ...item, product };
            } catch (error) {
                console.error(`Error fetching product ${item.productId}:`, error);
                return { ...item, product: { name: "The product you added isn't available", price: 0, imageUrl: "" } };
            }
        });

        this.cartItems = await Promise.all(productPromises);
        this.calculateSubtotal();
        this.isLoading = false;
    }

    private calculateSubtotal(): void {
        this.subtotal = this.cartItems.reduce(
            (acc, item) => acc + (item.product?.price || 0) * item.quantity,
            0
        );
    }

    private handleApplyDiscount(): void {
        const input: HTMLInputElement | null | undefined = this.shadowRoot?.querySelector("#discount-code");
        if (input && input.value === "Luca20") {
            this.discount = this.subtotal * 0.2;
        } else {
            this.discount = 0;
        }
    }

    private calculateTotal(): number {
        return this.subtotal + (this.cartItems.length > 0 ? this.shipping : 0) - this.discount;
    }

    private handleQuantityChange(productId: string, newQuantity: number): void {
        if (newQuantity <= 0) {
            this.handleDelete(productId);
        } else {
            CartService.updateItemQuantity(productId, newQuantity);
            this.cartItems = this.cartItems.map((item: CartItem) =>
                item.productId === productId ? { ...item, quantity: newQuantity } : item
            );
            this.calculateSubtotal();
        }
    }

    private handleDelete(productId: string): void {
        CartService.removeItem(productId);
        this.cartItems = this.cartItems.filter((item: CartItem) => item.productId !== productId);
        this.calculateSubtotal();
    }

    private storeTotalAmount(): void {
        const totalAmount: number = this.calculateTotal();
        localStorage.setItem("totalAmount", totalAmount.toFixed(2));
    }

    private handleCheckout(): void {
        if (this.cartItems.length === 0) {
            this.errorMessage = "You have no items to check out.";
            return;
        }
        this.storeTotalAmount();
        const checkoutPage: HTMLElement = document.createElement("checkout-page");
        this.replaceWith(checkoutPage);
    }

    public static styles = css`
        :host {
            display: block;
            padding: 16px;
            font-family: "Poppins", sans-serif;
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
            color: #373e98;
            border-bottom: 1px solid #f0eeed;
            padding: 20px 60px;
            display: flex;
            align-items: center;
            gap: 20px;
        }

        .heading ion-icon {
            font-size: 40px;
            color: #ffc633;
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
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            background-color: #ffffff;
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
            border-bottom: 1px solid #e0e0e0;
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

        .shipping {
            margin-bottom: 4px;
        }

        .total {
            color: black;
            margin-bottom: 15px;
            border-top: 1px solid #e0e0e0;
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
            background-color: #373e98;
            color: #ffc633;
            border: none;
            border-radius: 62px;
            cursor: pointer;
            font-weight: 600;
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
            text-align: center;
        }

        .btn-outline {
            padding: 10px 10%;
            background-color: #373e98;
            color: #ffc633;
            border: none;
            border-radius: 62px;
            cursor: pointer;
        }

        .error-message {
            color: red;
            font-weight: bold;
            margin-top: 10px;
        }

        @media only screen and (max-width: 768px) {
            .main-content {
                flex-direction: column;
            }
        }
    `;

    protected render(): TemplateResult {
        return html`
            <div class="navlinks">
                <a href="./" id="navlink">Home</a> <ion-icon name="chevron-forward-outline"></ion-icon> Cart
            </div>
            <div class="container">
                <h1 class="heading">
                    <ion-icon name="cart-outline"></ion-icon>
                    Shopping Cart
                </h1>
                <div class="main-content">
                    <section class="check-out">
                        <h2 class="section-heading">Your Items</h2>
                        ${this.isLoading
                            ? html`<p>Loading...</p>`
                            : html`
                                  ${this.cartItems.length === 0
                                      ? html`<p>Your cart is empty.</p>`
                                      : this.cartItems.map(
                                            (item) => html`
                                                <div class="product-card">
                                                    <div class="card">
                                                        <div class="img-box">
                                                            ${item.product.imageUrl
                                                                ? html`
                                                                      <img
                                                                          src="${item.product.imageUrl}"
                                                                          alt="${item.product.name}"
                                                                          width="80px"
                                                                          class="product-img"
                                                                      />
                                                                  `
                                                                : html``}
                                                        </div>
                                                        <div class="detail">
                                                            <h4 class="product-name">${item.product.name}</h4>
                                                            <div class="price">
                                                                ${item.product.price > 0
                                                                    ? html`€${(
                                                                          item.product.price *
                                                                          item.quantity
                                                                      ).toFixed(2)}`
                                                                    : ""}
                                                            </div>
                                                            ${item.product.price > 0
                                                                ? html`
                                                                      <div class="wrapper">
                                                                          <div class="product-qty">
                                                                              <div class="big-btn">
                                                                                  <button
                                                                                      id="decrement"
                                                                                      @click="${(): void =>
                                                                                          this.handleQuantityChange(
                                                                                              item.productId,
                                                                                              item.quantity - 1
                                                                                          )}"
                                                                                  >
                                                                                      <ion-icon
                                                                                          name="remove-outline"
                                                                                      ></ion-icon>
                                                                                  </button>
                                                                                  <span id="quantity"
                                                                                      >${item.quantity}</span
                                                                                  >
                                                                                  <button
                                                                                      id="increment"
                                                                                      @click="${(): void =>
                                                                                          this.handleQuantityChange(
                                                                                              item.productId,
                                                                                              item.quantity + 1
                                                                                          )}"
                                                                                  >
                                                                                      <ion-icon
                                                                                          name="add-outline"
                                                                                      ></ion-icon>
                                                                                  </button>
                                                                              </div>
                                                                          </div>
                                                                      </div>
                                                                  `
                                                                : html``}
                                                        </div>
                                                        <button
                                                            id="product-delete-btn"
                                                            @click="${(): void =>
                                                                this.handleDelete(item.productId)}"
                                                        >
                                                            <ion-icon name="trash-outline"></ion-icon>
                                                        </button>
                                                    </div>
                                                </div>
                                            `
                                        )}
                              `}
                    </section>
                    <section class="order-summary">
                        <h2 class="section-heading">Order Summary</h2>
                        <div class="wrapper">
                            <div class="amount">
                                <div class="subtotal">
                                    <span>Subtotal</span>
                                    <span class="money-amount">€${this.subtotal.toFixed(2)}</span>
                                </div>
                                <div class="discount">
                                    <span>Discount</span>
                                    <span class="money-amount" id="discount"
                                        >- €${this.discount.toFixed(2)}</span
                                    >
                                </div>
                                ${this.cartItems.length > 0
                                    ? html`
                                          <div class="shipping">
                                              <span>Shipping</span>
                                              <span class="money-amount">€${this.shipping.toFixed(2)}</span>
                                          </div>
                                      `
                                    : ""}
                                <div class="total">
                                    <span>Total</span>
                                    <span class="money-amount">€${this.calculateTotal().toFixed(2)}</span>
                                </div>
                                <div class="wrapper-flex">
                                    <input
                                        type="text"
                                        id="discount-code"
                                        class="input-default"
                                        placeholder="Add promo code"
                                    />
                                    <button class="btn-outline" @click="${this.handleApplyDiscount}">
                                        Apply
                                    </button>
                                </div>
                            </div>
                            <br />
                            <button class="btn-checkout" @click="${this.handleCheckout}">
                                Go to Checkout<ion-icon
                                    id="arrow-btn"
                                    name="arrow-forward-outline"
                                ></ion-icon>
                            </button>
                            ${this.errorMessage
                                ? html`<div class="error-message">${this.errorMessage}</div>`
                                : ""}
                        </div>
                    </section>
                </div>
            </div>
        `;
    }
}
