import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { ProductService } from "../../services/ProductService";
import { CartService } from "../../services/CartService";
import { OrderItem } from "@shared/types";

@customElement("product-page")
export class ProductPage extends LitElement {
    @property({ type: Number })
    private currentProductId = 0;

    @property({ type: Number })
    private price: number = 24.99;

    @property({ type: String })
    public title: string = "Loading...";

    @property({ type: String })
    private description: string = "Fetching product details...";

    @property({ type: String })
    private imageUrl: string = "";

    @property({ type: String })
    private demoLink: string = "";

    @property({ type: Boolean })
    private isLoading: boolean = true;

    @property({ type: String })
    private productType: string = "";

    @property({ type: Boolean })
    private showModal: boolean = false;

    @property({ type: String })
    private modalMessage: string = "";

    @query("#modal")
    private modal!: HTMLDivElement;
    @property({ type: String })
    private learn: string = "";

    public connectedCallback(): void {
        super.connectedCallback();
        void this.fetchData();
    }

    private _productService: ProductService = new ProductService();

    private async fetchData(): Promise<void> {
        try {
            // Set loading state True
            this.isLoading = true;

            // Get product data by product ID
            const data: any = await this._productService.getProduct(this.currentProductId);

            // Set loading state false
            this.isLoading = false;

            // Set state properties in component using fetched data
            this.price = Number(data.price);
            this.description = data.description;
            this.title = data.name;
            this.imageUrl = this.getImageUrl(data);
            this.productType = data.categoryName;
            this.demoLink = data.demo_link;
            this.learn = data.learn;

            console.log(data);
        } catch (error) {
            // Handle error
            console.error("Fetch error:", error);
            this.isLoading = false;
        }
    }

    public static styles = css`
        :host {
            display: block;
            max-width: 1200px;
            margin: auto;
            font-family: "Poppins", sans-serif;
            color: #333;
        }

        .breadcrumb {
            display: flex;
            align-items: center;
            padding: 1rem 0;
        }

        .breadcrumb .icon {
            height: 12px;
            width: 12px;
        }

        .breadcrumb {
            display: flex;
            align-items: center;
            padding: 1rem 0;
        }
        .breadcrumb a {
            color: #007bff;
            text-decoration: none;
            margin: 0 0.5rem;
        }
        .breadcrumb .icon {
            height: 12px;
            width: 12px;
        }

        .product-container {
            display: flex;
            gap: 2rem;
            padding: 1rem 1rem 1rem 0;
        }

        
        .main-image {
    flex: 1;
    max-width: 400px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-size: cover;
    background-position: center;
}
        .main-image img {
            width: 100%;
            border-radius: 5px;
        }
        .product-name-overlay {
    color: white;
    font-size: 1.5em;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px;
    border-radius: 10px;
}
        .details-container {
            flex: 2;
            display: flex;
            flex-direction: column;
        }
        .details-container h1 {
            font-size: 24px;
            margin-bottom: 10px;
        }
        .details-container p {
            font-size: 16px;
            margin-bottom: 20px;
        }
        .price {
            font-size: 24px;
            color: #373e98;
            margin-bottom: 20px;
        }

        .quantity-container {
            display: flex;
            align-items: center;
            background-color: #f5f5f5;
            border-radius: 25px;
            padding: 10px 20px;
        }

        .quantity-container button {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
        }

        .quantity-container input {
            width: 40px;
            text-align: center;
            margin: 0 10px;
            border: none;
            background: none;
            font-size: 18px;
        }

        .breadcrumb {
            padding-top: 1rem;
            padding-bottom: 1rem;
        }

        .breadcrumb a {
            color: #535353;
        }

        .main-image {
            flex: 1;
            max-width: 400px;
        }
        .main-image img {
            width: 100%;
            border-radius: 5px;
        }
        .details-container {
            flex: 2;
            display: flex;
            flex-direction: column;
        }
        .details-container h1 {
            font-size: 24px;
            font-weight: 500;
            margin-bottom: 10px;
        }
        .details-container p {
            font-size: 16px;
            margin-bottom: 20px;
        }

        .price {
            font-weight: 500;
            font-size: 24px;
            color: #373e98;
            margin-bottom: 20px;
        }

        .quantity-container {
            display: flex;
            align-items: center;
            background-color: #f5f5f5;
            border-radius: 25px;
            padding: 10px 20px;
        }

        .quantity-container button {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
        }

        #demo-button.disabled {
            pointer-events: none;
            opacity: 0.5;
        }

        .quantity-container input {
            flex: 0 0 30%;
            text-align: center;
            margin: 0 10px;
            border: none;
            background: none;
            font-size: 18px;
        }

        .button {
            padding: 1rem 8rem;
            background-color: #373e98;
            color: #ffc633;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-size: 0.8rem;
            font-weight: bold;
            flex: 0 0 60%;
        }

        #order-container {
            display: flex;
            gap: 1rem;
            align-items: center;
        }

        .description-container h2 {
            font-weight: 500;
            border-bottom: solid;
            border-color: #e3e3e3;
            padding-bottom: 10px;
            border-width: 2px;
        }

        .description-container {
            padding-bottom: 2rem;
        }

        #demo-button {
            padding: 0.8rem 2rem;
            background-color: #373e98;
            color: #ffc633;
            display: inline-flex;
            justify-content: center;
            align-items: center;
            border: none;
            border-radius: 5px;
            font-size: 0.7rem;
            font-weight: bold;
            white-space: nowrap;
            text-decoration: none;
        }

        #demo-container {
            padding: 1rem 0 1rem 0;
        }

        #demo-button svg {
            width: 1rem;
            height: 1rem;
            margin-right: 0.5rem;
            fill: currentColor;
        }

        .modal {
            display: none;
            position: fixed;
            z-index: 1;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: auto;
            background-color: rgb(0, 0, 0);
            background-color: rgba(0, 0, 0, 0.4);
            padding-top: 60px;
        }

        .modal-content {
            background-color: #fefefe;
            margin: 5% auto;
            padding: 20px;
            border: 1px solid #888;
            width: 80%;
            max-width: 300px;
            text-align: center;
            border-radius: 10px;
        }

        .close {
            color: #aaa;
            float: right;
            font-size: 28px;
            font-weight: bold;
        }

        .close:hover,
        .close:focus {
            color: black;
            text-decoration: none;
            cursor: pointer;
        }

        .show {
            display: block;
        }
        .learn-label {
            background-color: #f0f8ff;
            border: 1px solid #d1e7dd;
            padding: 10px;
            border-radius: 5px;
            font-size: 16px;
            margin-bottom: 20px;
            color: #0c5460;
        }
    `;

    protected renderBreadcrumb(): TemplateResult {
        return html`
            <a href="#">Home</a>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="icon"
            >
                <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
            ${this.productType === "Games"
                ? html`<a href="#">Games</a>`
                : html`
                      <a href="#">Merchandise</a>
                      <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke-width="1.5"
                          stroke="currentColor"
                          class="icon"
                      >
                          <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="m8.25 4.5 7.5 7.5-7.5 7.5"
                          />
                      </svg>
                      <a href="#">Accessories</a>
                  `}
        `;
    }

    protected render(): TemplateResult {
        const imageUrl: string = this.imageUrl;
        const randomColor: string = this.generateRandomColor();
        return html`
            <div>
                <div>
                    <div class="breadcrumb">
                        ${this.isLoading
                            ? html`<span class="loading">Loading...</span>`
                            : this.renderBreadcrumb()}
                    </div>
                    <div class="product-container">
                    <div
                        class="main-image"
                        style="background-color: ${imageUrl ? "transparent" : randomColor};"
                    >
                        ${imageUrl
                            ? html`<img src=${imageUrl} alt="Main Image" />`
                            : html`<div class="product-name-overlay">${this.title}</div>`}
                        </div>
                        <div class="details-container">
                            <h1>${this.title}</h1>
                            <div class="price">€${this.price.toFixed(2)}</div>
                            ${this.learn
                                ? html`<div class="learn-label">What do I learn? ${this.learn}</div>`
                                : ""}
                            <p>${this.description}</p>
                            <div id="order-container">
                                <div class="quantity-container">
                                    <button @click="${this.decreaseQuantity}">-</button>
                                    <input id="quantity" type="number" value="1" min="1" />
                                    <button @click="${this.increaseQuantity}">+</button>
                                </div>
                                <button @click="${this.addToCart}" class="button">Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    ${this.productType === "Games"
                        ? html` <div id="demo-container">
                              <a
                                  href=${this.demoLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  id="demo-button"
                                  ?disabled=${!this.demoLink}
                                  class=${this.demoLink ? "" : "disabled"}
                              >
                                  <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke-width="1.5"
                                      stroke="currentColor"
                                      class="w-4 h-4"
                                  >
                                      <path
                                          stroke-linecap="round"
                                          stroke-linejoin="round"
                                          d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z"
                                      />
                                  </svg>
                                  Play demo
                              </a>
                          </div>`
                        : html``}

                    <div class="description-container">
                        <h2>Product Details</h2>
                        <p>${this.description}</p>
                    </div>
                </div>
            </div>
            <div id="myModal" class="modal">
                <div class="modal-content">
                    <span class="close" @click="${this.closeModal}">&times;</span>
                    <p>${this.modalMessage}</p>
                </div>
            </div>
        `;
    }

    private decreaseQuantity(): void {
        const input: HTMLInputElement | null | undefined =
            this.shadowRoot?.querySelector("input[type='number']");
        if (input && input.valueAsNumber > 1) {
            input.valueAsNumber -= 1;
        }
    }

    private increaseQuantity(): void {
        const input: HTMLInputElement | null | undefined =
            this.shadowRoot?.querySelector("input[type='number']");
        if (input) {
            input.valueAsNumber += 1;
        }
    }

    private addToCart(): void {
        const input: HTMLInputElement | null | undefined = this.shadowRoot?.querySelector("#quantity");
        if (input) {
            const quantity: number = input.valueAsNumber;
            CartService.addItemToCart(this.currentProductId.toString(), quantity);
            this.modalMessage = `Added "${this.title}" with quantity ${quantity} to cart.`;
            this.showModal = true;
            this.displayModal();
        }
    }

    private displayModal(): void {
        const modal: HTMLDivElement | null = this.shadowRoot?.getElementById("myModal") as HTMLDivElement;
        if (modal) {
            modal.classList.add("show");
            setTimeout(() => this.closeModal(), 2200);
        }
    }

    private closeModal(): void {
        const modal: HTMLDivElement | null = this.shadowRoot?.getElementById("myModal") as HTMLDivElement;
        if (modal) {
            modal.classList.remove("show");
        }
        this.showModal = false;
    }

    private getImageUrl(item: OrderItem): string {
        if (item.external_product_image_url) {
            return item.external_product_image_url;
        } else if (item.imagePath) {
            return `../../public/${item.imagePath}`;
        } else {
            return "../../public/assets/productPhotos/default.png";
        }
    }

    private generateRandomColor(): string {
          const letters:any = "0123456789ABCDEF";
          let color:any = "#";
          for (let i:number = 0; i < 6; i++) {
              color += letters[Math.floor(Math.random() * 16)];
          }
          return color;
      }
      
    }