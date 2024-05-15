import { LitElement, html, css, TemplateResult, CSSResultGroup } from "lit";
import { customElement, state } from "lit/decorators.js";
import { OrderItem } from "@shared/types/OrderItem"; // Adjust path as necessary
import { OrderItemService } from "../../services/OrderItemService";

@customElement("admin-page")
export class AdminPage extends LitElement {
    @state()
    private orderItems: OrderItem[] = [];

    private orderItemService: OrderItemService = new OrderItemService();

    public static styles: CSSResultGroup = css`
        :host {
            display: block;
            padding: 24px;
            box-sizing: border-box;
            font-family: 'Arial', sans-serif;
        }
        .product-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
        }
        .product-card {
            border: 1px solid #ccc;
            padding: 16px;
            text-align: center;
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

    protected render(): TemplateResult {
        return html`
            <h1>All Products</h1>
            <div class="product-grid">
                ${this.orderItems.map(item => html`
                    <div class="product-card">
                        <h3>${item.name}</h3>
                        <p>${item.description}</p>
                        <p><strong>€${item.price}</strong></p>
                    </div>
                `)}
            </div>
        `;
    }
}
