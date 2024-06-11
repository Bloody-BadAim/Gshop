import { LitElement, html, css, TemplateResult } from "lit";
import { OrderItem } from "@shared/types/OrderItem";
import { customElement, property, state } from "lit/decorators.js";

@customElement("product-modal")
export class ProductModal extends LitElement {
    @property({ type: Object }) public product: OrderItem | null = null;
    @state() private selectedCategory: number | null = this.product?.categoryId || null;

    public static styles = css`
        :host {
            display: block;
        }
        .modal {
            display: flex;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: auto;
            background-color: rgba(0, 0, 0, 0.7);
            justify-content: center;
            align-items: center;
        }
        .modal-content {
            background-color: #fefefe;
            padding: 20px;
            border: 1px solid #888;
            border-radius: 10px;
            width: 80%;
            max-width: 600px;
            position: relative;
        }
        .close {
            color: #aaa;
            position: absolute;
            top: 10px;
            right: 10px;
            font-size: 28px;
            font-weight: bold;
            cursor: pointer;
        }
        .close:hover,
        .close:focus {
            color: black;
            text-decoration: none;
        }
        form {
            display: flex;
            flex-direction: column;
        }
        label {
            margin-top: 10px;
        }
        input,
        select,
        textarea,
        button {
            margin-top: 5px;
            padding: 10px;
            font-size: 16px;
            border-radius: 5px;
        }
        button {
            background-color: #4a4fbf;
            color: white;
            border: none;
            cursor: pointer;
            margin-top: 20px;
            transition: background-color 0.3s, transform 0.3s;
        }
        button:hover {
            background-color: #373e98;
        }
    `;

    private handleCategoryChange(e: Event): void {
        const target: HTMLSelectElement = e.target as HTMLSelectElement;
        this.selectedCategory = parseInt(target.value, 10);
        this.requestUpdate();
    }

    private handleSubmit(e: Event): void {
        e.preventDefault();
        const formData: FormData = new FormData(e.target as HTMLFormElement);
        const product: OrderItem = {
            id: this.product?.id || 0,
            name: formData.get("name") as string,
            price: parseFloat(formData.get("price") as string),
            categoryId: parseInt(formData.get("category") as string, 10),
            description: formData.get("description") as string,
            learn: formData.get("learn") as string,
            type: formData.get("type") as string,
            external_product_image_url: this.selectedCategory === 1 ? formData.get("external_product_image_url") as string : null,
            imagePath: this.selectedCategory === 2 ? formData.get("imagePath") as string : ""
        };

        this.dispatchEvent(
            new CustomEvent("save-product", { detail: product, bubbles: true, composed: true })
        );
        this.closeModal();
    }

    private closeModal(): void {
        this.dispatchEvent(new CustomEvent("modal-closed", { bubbles: true, composed: true }));
    }

    public render(): TemplateResult {
        return html`
            <div class="modal">
                <div class="modal-content">
                    <span class="close" @click="${this.closeModal}">&times;</span>
                    <h2>${this.product ? "Edit Product" : "Add New Product"}</h2>
                    <form @submit="${this.handleSubmit}">
                        <label for="name">Name:</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            .value="${this.product?.name || ""}"
                            required
                        />

                        <label for="price">Price:</label>
                        <input
                            type="number"
                            step="0.01"
                            id="price"
                            name="price"
                            .value="${this.product?.price || ""}"
                            required
                        />

                        <label for="category">Category:</label>
                        <select id="category" name="category" @change="${this.handleCategoryChange}">
                            <option value="1" ?selected="${this.product?.categoryId === 1}">Game</option>
                            <option value="2" ?selected="${this.product?.categoryId === 2}">Merchandise</option>
                        </select>

                        <label for="description">Description:</label>
                        <textarea id="description" name="description">${this.product?.description || ""}</textarea>

                        <label for="learn">Learn:</label>
                        <input
                            type="text"
                            id="learn"
                            name="learn"
                            .value="${this.product?.learn || ""}"
                        />

                        <label for="type">Type:</label>
                        <input
                            type="text"
                            id="type"
                            name="type"
                            .value="${this.product?.type || ""}"
                        />

                        <label for="external_product_image_url">Game Image URL:</label>
                        <input
                            type="text"
                            id="external_product_image_url"
                            name="external_product_image_url"
                            .value="${this.product?.external_product_image_url || ""}"
                            ?disabled="${this.selectedCategory !== 1}"
                        />

                        <label for="imagePath">Merch Image Path:</label>
                        <input
                            type="text"
                            id="imagePath"
                            name="imagePath"
                            .value="${this.product?.imagePath || ""}"
                            ?disabled="${this.selectedCategory !== 2}"
                        />

                        <button type="submit">Save</button>
                    </form>
                </div>
            </div>
        `;
    }
}
