import { LitElement, html, css, TemplateResult, CSSResultGroup, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { OrderItem } from "@shared/types/OrderItem";
import { OrderItemService } from "../../services/OrderItemService";
import "./modal";

@customElement("admin-page")
export class AdminPage extends LitElement {
    @state()
    private orderItems: OrderItem[] = [];

    @state()
    private isModalOpen: boolean = false;

    @state()
    private productToEdit: OrderItem | null = null;

    private orderItemService: OrderItemService = new OrderItemService();

    public static styles: CSSResultGroup = css`
        :host {
            display: block;
            padding: 24px;
            box-sizing: border-box;
            font-family: "Arial", sans-serif;
            align-items: center; /* Centers children horizontally in the middle */
            justify-content: center; /* Centers children vertically in the middle */
        }

        .product-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
        }

        .product-card {
            padding: 16px;
            text-align: center;
            border-radius: 20px;
            box-shadow: 1px 2px 3px 0 rgba(0, 0, 0, 0.46);
        }

        .product-image {
            object-fit: contain;
            width: 100%;
            height: 300px;
            margin-bottom: 10px;
        }

        .addbutton {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 10px 20px;
            background-color: #373E98;
            color: #FFFFFF;
            font-family: 'Arial', sans-serif;
            font-size: 14px;
            font-weight: 700;
            border-radius: 30px;
            border: none;
            cursor: pointer;
            text-decoration: none;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
            margin-top: 20px;
            transition: background-color 0.3s, transform 0.3s;
        }

        .addbutton:hover, .addbutton:focus {
            background-color: #4a4fbf;
        }

        .button-container {
            display: flex;
            justify-content: center;
            width: 100%; /* Ensures the container takes full width of its parent */
            margin-top: 20px; /* Optional: Adds space above the button */
        }
    `;

    protected firstUpdated(): Promise<void> {
        return this.loadOrderItems();
    }

    private async loadOrderItems(): Promise<void> {
        const result: OrderItem[] | undefined = await this.orderItemService.getAll();
        if (result) {
            this.orderItems = result;
        } else {
            console.error("Failed to fetch order items");
        }
    }

    private openModalForNewProduct(): void {
        this.productToEdit = null;
        this.isModalOpen = true;
    }

    private openModalForEditProduct(product: OrderItem): void {
        this.productToEdit = product;
        this.isModalOpen = true;
    }

    private async handleSaveProduct(event: CustomEvent): Promise<void> {
        const product: OrderItem = event.detail as OrderItem;
        if (product.id) {
            await this.orderItemService.updateProductDetails(product);
        } else {
            await this.orderItemService.addProduct(product);
        }
        this.isModalOpen = false;
        void this.loadOrderItems(); // Refresh the product list after saving
    }

    private closeModal(): void {
        this.isModalOpen = false;
    }

    protected render(): TemplateResult {
        return html`
            <h1>All Products</h1>
            <div class="product-grid">
                ${this.orderItems.map(
                    (item) => html`
                        <div class="product-card">
                            <img class="product-image" src="/assets/img/${item.id}.png" alt="${item.name}" />
                            <h3>${item.name}</h3>
                            <p>${item.description}</p>
                            <p><strong>€${item.price}</strong></p>
                            <button @click="${():void => this.openModalForEditProduct(item)}">Edit</button>
                        </div>
                    `
                )}
            </div>
            <div class="button-container">
                <button class="addbutton" @click="${this.openModalForNewProduct}">Add product</button>
            </div>

            ${this.isModalOpen
                ? html`
                    <modal-component ?open="${this.isModalOpen}" @modal-closed="${this.closeModal}">
                        <product-modal
                            .product="${this.productToEdit}"
                            @save-product="${this.handleSaveProduct}"
                        ></product-modal>
                    </modal-component>
                `
                : nothing}
        `;
    }
}
