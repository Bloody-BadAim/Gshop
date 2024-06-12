import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { ProductService } from "../../services/ProductService";
import { CartService } from "../../services/CartService";

interface CartItem {
    productId: string;
    quantity: number;
    product?: any;
}

interface ShippingInformation {
    country: string;
    fullName: string;
    email: string;
    address: string;
    zipCode: string;
    city: string;
}

interface BillingInformation {
  address: string;
  zipCode: string;
  city: string;
}

@customElement("order-confirmation-page")
export class OrderConfirmationPage extends LitElement {
  @property({ type: Array })
    private cartItems: CartItem[] = [];

    @property({ type: Boolean })
    private isLoading: boolean = true;

    @property({ type: Object })
    private shippingInformation: ShippingInformation | null = null;

    @property({ type: Object })
    private billingInformation: BillingInformation | string | null = null;

    @property({ type: Number })
    private totalAmount: number = 0;

    @property({ type: String })
    private orderNumber: string = "";

    @property({ type: String })
    private paymentMethod: string = "";

    private productService: ProductService = new ProductService();

    public async connectedCallback(): Promise<void> {
        super.connectedCallback();
        await this.fetchCartItems();
        this.fetchShippingInformation();
        this.fetchBillingInformation();
        this.fetchTotalAmount();
        this.fetchPaymentMethod();
        this.generateOrderNumber();
    }

    private async fetchCartItems(): Promise<void> {
        this.isLoading = true;
        const items: { productId: string; quantity: number }[] = CartService.getCartItems();
        const productPromises: Promise<CartItem>[] = items.map(async (item) => {
            try {
                const product: any = await this.productService.getProduct(Number(item.productId));
                product.imageUrl = product.external_product_image_url
                    ? product.external_product_image_url
                    : `../../public/assets/productPhotos/${product.id}.png`;
                return { ...item, product };
            } catch (error) {
                console.error(`Error fetching product ${item.productId}:`, error);
                return { ...item, product: null };
            }
        });

        this.cartItems = await Promise.all(productPromises);
        this.isLoading = false;
    }

    private fetchShippingInformation(): void {
        const storedInfo: string | null = localStorage.getItem("shippingInformation");
        if (storedInfo) {
            this.shippingInformation = JSON.parse(storedInfo) as ShippingInformation;
        }
    }

    private fetchBillingInformation(): void {
        const storedInfo: string | null = localStorage.getItem("billingInformation");
        if (storedInfo) {
            this.billingInformation = storedInfo === "same-as-shipping" ? "same-as-shipping" : JSON.parse(storedInfo) as BillingInformation;
        }
    }

    private fetchTotalAmount(): void {
        const storedTotal: string | null = localStorage.getItem("totalAmount");
        if (storedTotal) {
            this.totalAmount = parseFloat(storedTotal);
        }
    }

    private fetchPaymentMethod(): void {
        const storedPaymentMethod: string | null = localStorage.getItem("paymentMethod");
        if (storedPaymentMethod) {
            this.paymentMethod = storedPaymentMethod;
        }
    }

    private generateOrderNumber(): void {
        const letters: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const numbers: string = "0123456789";
        const letter: string = letters.charAt(Math.floor(Math.random() * letters.length));
        const numPart: string = Array.from({ length: 5 }, () => numbers.charAt(Math.floor(Math.random() * numbers.length))).join("");
        this.orderNumber = `#${letter}${numPart}`;
    }

    public static styles = css`
        :host {
            display: block;
            padding: 16px;
            font-family: Arial, sans-serif;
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

        .main-content {
            display: flex;
            flex-wrap: wrap;
            padding: 20px 60px;
            gap: 20px;
        }

        .order-summary {
            padding: 20px;
            border: 1px solid #E0E0E0;
            border-radius: 8px;
            background-color: #FFFFFF;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            flex: 1;
            margin-bottom: 20px;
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

        .product-description {
            font-weight: lighter;
            font-size: smaller;
        }
        
        .Thankyou-text {
          color: #373E98;
        }

        #thankyou {
            max-height: 500px;
        }

        .Email-text {
          color: #FFC633;
        }

        .total {
            color: black;
            margin-bottom: 15px;
        }

        .money-amount {
            color: black;
            display: flex;
            align-items: center;
            justify-content: left
        }

        .btn-back-to-home {
            padding: 20px 40%;
            background-color: #373E98;
            color: #FFC633;
            border: none;
            border-radius: 62px;
            cursor: pointer;
            font-weight: 600;
        }
        .product-name-overlay {
    color: white;
    font-size: 1.2em;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px;
    border-radius: 10px;
}


        @media only screen and (max-width: 768px) {
            .main-content {
                flex-direction: column;
            }
        }
    `;

private generateRandomColor(): string {
    const letters:any = "0123456789ABCDEF";
    let color:string = "#";
    for (let i:number = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

private getImageUrl(item: any): string {
    if (item.external_product_image_url) {
        return item.external_product_image_url;
    } else if (item.imagePath) {
        return `../../public/${item.imagePath}`;
    } else {
        return ""; // Indicate that a background color should be used
    }
}

private renderProductCard(item: CartItem): TemplateResult {
    const imageUrl:any = this.getImageUrl(item.product);
    const randomColor:any = this.generateRandomColor();

    return html`
        <div class="product-card">
            <div class="card">
                <div class="img-box" style="background-color: ${imageUrl ? "transparent" : randomColor};">
                    ${imageUrl
                        ? html`
                              <img
                                  src="${imageUrl}"
                                  alt="${item.product.name}"
                                  width="80px"
                                  class="product-img"
                              />
                          `
                        : html`<div class="product-name-overlay">${item.product.name}</div>`}
                </div>
                <div class="detail">
                    <h4 class="product-name">${item.product.name}</h4>
                    <div class="price">€${(item.product.price * item.quantity).toFixed(2)}</div>
                    <div class="quantity">Quantity: ${item.quantity}</div>
                </div>
            </div>
        </div>
    `;
}


protected render(): TemplateResult {
    return html`
        <div class="container">
            <h1 class="heading">Order Confirmation ${this.orderNumber}</h1>
            <div class="main-content">
                <section class="order-summary">
                    <h2 class="section-heading">Your Items</h2>
                    ${this.isLoading
                        ? html`<p>Loading...</p>`
                        : html`
                            ${this.cartItems.length === 0
                                ? html`<p>Your cart is empty.</p>`
                                : this.cartItems.map(
                                    (item) => this.renderProductCard(item)
                                )}
                        `}
                </section>
                <section class="order-summary" id="thankyou">
                    <h2 class="Thankyou-text">Thank you for shopping at LucaStars!</h2>
                    <h4 class="Email-text">You will shortly receive a confirmation email at ${this.shippingInformation?.email}</h4>
                    ${this.shippingInformation
                        ? html`
                            <div class="shipping-information">
                                <h4 class="section-heading">Shipping information</h4>
                                <div><strong>Full Name:</strong> ${this.shippingInformation.fullName}</div>
                                <div><strong>Email:</strong> ${this.shippingInformation.email}</div>
                                <div><strong>Address:</strong> ${this.shippingInformation.address}, ${this.shippingInformation.city}, ${this.shippingInformation.zipCode}, ${this.shippingInformation.country}</div>
                            </div>
                            <br>
                        `
                        : html`<p>No shipping information available.</p>`}
                    ${this.billingInformation
                        ? typeof this.billingInformation === "string" && this.billingInformation === "same-as-shipping"
                            ? html`<p><strong>Billing address same as shipping address</strong></p>`
                            : html`
                                <div class="billing-information">
                                    <div><strong>Billing Address:</strong> ${(this.billingInformation as BillingInformation).address}, ${(this.billingInformation as BillingInformation).city}, ${(this.billingInformation as BillingInformation).zipCode}</div>
                                </div>
                            `
                        : html`<p>No billing information available.</p>`}
                    <div class="total">
                        <br>
                        <div class="money-amount"><strong>Total amount paid: </strong> &#160; €${this.totalAmount.toFixed(2)}</div>
                    </div>
                    <div class="total">
                        <br>
                        <div class="money-amount"><strong>Payment Method:</strong> &#160; ${this.paymentMethod}</div>
                    </div>
                    <br>
                    <button class="btn-back-to-home" @click="${this.handleBackToHome}">Back to Shopping</button>
                </section>
            </div>
        </div>
    `;
}


private handleBackToHome(): void {
  localStorage.clear();
  window.location.href = "./";
}
}
