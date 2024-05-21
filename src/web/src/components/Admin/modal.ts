import { LitElement, html, css, TemplateResult } from "lit";
import { OrderItem } from "@shared/types/OrderItem";
import { customElement, property } from "lit/decorators.js";

@customElement("product-modal")
export class ProductModal extends LitElement {
    @property({ type: Object }) public product: OrderItem | null = null;

    public static styles = css`
        :host {
            display: block;
        }
        .modal-content {
            background-color: #fefefe;
            margin: 5% auto;
            padding: 20px;
            border: 1px solid #888;
            width: 80%;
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
    `;

    private handleSubmit(e: Event): void {
        e.preventDefault();
        const formData: FormData = new FormData(e.target as HTMLFormElement);
        const product: OrderItem = {
            id: this.product?.id || 0,  // Keep id if editing an existing product
            name: formData.get("name") as string,
            price: parseFloat(formData.get("price") as string),
            categoryId: parseInt(formData.get("category") as string, 10),
            description: formData.get("description") as string,
            imageURLs: [] // Note: Handle image separately if needed
        };

        this.dispatchEvent(new CustomEvent("save-product", { detail: product, bubbles: true, composed: true }));
        this.closeModal();
    }

    private closeModal(): void {
        this.dispatchEvent(new CustomEvent("modal-closed", { bubbles: true, composed: true }));
    }

    public render(): TemplateResult {
        return html`
            <div class="modal-content">
                <span class="close" @click="${this.closeModal}">&times;</span>
                <h2>${this.product ? "Edit Product" : "Add New Product"}</h2>
                <form @submit="${this.handleSubmit}">
                    <label for="name">Name:</label>
                    <input type="text" id="name" name="name" .value="${this.product?.name || ""}" required />

                    <label for="price">Price:</label>
                    <input type="number" id="price" name="price" .value="${this.product?.price || ""}" required />

                    <label for="category">Category:</label>
                    <select id="category" name="category">
                        <option value="1" ?selected="${this.product?.categoryId === 1}">Game</option>
                        <option value="2" ?selected="${this.product?.categoryId === 2}">Merchandise</option>
                    </select>

                    <label for="description">Description:</label>
                    <textarea id="description" name="description">${this.product?.description || ""}</textarea>

                    <!-- Handle image upload separately if needed -->

                    <button type="submit">Save</button>
                </form>
            </div>
        `;
    }
}
