import { LitElement, html, css, TemplateResult, CSSResultGroup, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { OrderItem } from "@shared/types/OrderItem";
import { ProductService } from "../../services/ProductService";
import "./Modal";
import "./csv-import-modal";

@customElement("admin-page")
export class AdminPage extends LitElement {
    @state()
    private orderItems: OrderItem[] = [];

    @state()
    private isModalOpen: boolean = false;

    @state()
    private isCsvModalOpen: boolean = false;

    @state()
    private productToEdit: OrderItem | null = null;

    private productService: ProductService = new ProductService();

    public static styles: CSSResultGroup = css`
        :host {
            display: block;
            padding: 24px;
            box-sizing: border-box;
            align-items: center;
            justify-content: center;
            font-family: "Poppins", sans-serif;
        }

        .product-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 16px;
            justify-content: center;
            max-width: 100%;
        }

        .product-card {
            padding: 20px;
            text-align: center;
            width: 300px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            background-color: white;
            border-radius: 25px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s ease-in-out;
            margin: 0;
        }

        .product-card strong {
            font-size: 1em;
            color: #ffffff;
            background-color: #3f51b5;
            padding: 8px 12px;
            border-radius: 8px;
            display: inline-block;
            font-weight: bold;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            border: 2px solid #3f51b5;
            text-align: center;
        }

        .product-card:hover {
            transform: scale(1.1);
        }

        .product-image-container {
    position: relative;
    margin-bottom: 10px;
    border-radius: 10px;
    width: 100%;
    height: 250px;
    overflow: hidden;
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
}

.product-image-container .product-name-overlay {
    color: white;
    font-size: 1.5em;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px;
    border-radius: 10px;
}


        .addbutton,
        .editButton {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 10px 20px;
            background-color: #373e98;
            color: #ffffff;
            font-family: "Arial", sans-serif;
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

        .addbutton:hover,
        .addbutton:focus {
            background-color: #4a4fbf;
        }

        .editButton:hover,
        .editButton:focus {
            background-color: #bfbd4a;
        }

        .deleteButton {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 10px 20px;
            background-color: #983737;
            color: #ffffff;
            font-family: "Arial", sans-serif;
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

        .deleteButton:hover,
        .deleteButton:focus {
            background-color: #bf4a4a;
        }

        .button-container {
            margin-bottom: 1rem;
            display: flex;
            gap: 1rem;
            justify-content: center;
            width: 100%;
            margin-top: 20px;
            margin-bottom: 10px;
        }

        h1,
        h3,
        p {
            text-align: center;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            padding: 10px;
        }

        h3,
        p {
            margin: 0;
        }
    `;

    protected firstUpdated(): Promise<void> {
        return this.loadOrderItems();
    }

    private async loadOrderItems(): Promise<void> {
        const result: OrderItem[] | undefined = await this.productService.getAll();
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

    private openCsvImportModal(): void {
        this.isCsvModalOpen = true;
    }

    private async handleSaveProduct(event: CustomEvent): Promise<void> {
        const product: OrderItem = event.detail as OrderItem;
        if (product.categoryId === 1) {
            product.imagePath = ""; // Clear imagePath if category is Game
        } else if (product.categoryId === 2) {
            product.external_product_image_url = null; // Clear external_product_image_url if category is Merchandise
        }

        if (product.id) {
            await this.productService.updateProductDetails(product);
        } else {
            await this.productService.addProduct(product);
        }
        this.isModalOpen = false;
        void this.loadOrderItems();
    }

    private async handleDeleteProduct(productId: number): Promise<void> {
        const confirmed: boolean = window.confirm("Are you sure you want to delete this product?");
        if (confirmed) {
            await this.productService.deleteProduct(productId);
            void this.loadOrderItems(); // Refresh the product list after deletion
        }
    }

    private closeModal(): void {
        this.isModalOpen = false;
        this.isCsvModalOpen = false;
    }
    private generateRandomColor(): string {
        const letters:any = "0123456789ABCDEF";
        let color:any = "#";
        for (let i:number = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }
    

    protected render(): TemplateResult {
        return html`
            <h1>All Products</h1>
            <div class="button-container">
                <button class="addbutton" @click="${this.openModalForNewProduct}">Add product</button>
                <button class="addbutton" @click="${this.openCsvImportModal}">Import CSV file</button>
            </div>
            <div class="product-grid">
                ${this.orderItems.map(
                    (item) => {
                        const imageUrl: string = this.getImageUrl(item);
                        const randomColor: string = this.generateRandomColor();
                        return html`
                            <div class="product-card">
                                <div class="product-image-container" style="background-image: url('${imageUrl}'); background-color: ${imageUrl ? "transparent" : randomColor};">
                                    ${!imageUrl ? html`<div class="product-name-overlay">${item.name}</div>` : nothing}
                                </div>
                                <h3>${item.name}</h3>
                                <p>${item.description}</p>
                                <p><strong>€${item.price}</strong></p>
                                <button class="editButton" @click="${(): void => this.openModalForEditProduct(item)}">Edit</button>
                                <button class="deleteButton" @click="${(): Promise<void> => this.handleDeleteProduct(item.id)}">Delete</button>
                            </div>
                        `;
                    }
                )}
            </div>
            ${this.isModalOpen
                ? html`
                    <modal-component ?open="${this.isModalOpen}" @modal-closed="${this.closeModal}">
                        <product-modal .product="${this.productToEdit}" @save-product="${this.handleSaveProduct}"></product-modal>
                    </modal-component>
                `
                : nothing}
            ${this.isCsvModalOpen
                ? html`
                    <modal-component ?open="${this.isCsvModalOpen}" @modal-closed="${this.closeModal}">
                        <csv-import-modal .loadOrderItems="${this.loadOrderItems.bind(this)}" ?open="${this.isCsvModalOpen}"></csv-import-modal>
                    </modal-component>
                `
                : nothing}
        `;
    }
    

    private getImageUrl(item: OrderItem): string {
        if (item.external_product_image_url) {
            return item.external_product_image_url;
        } else if (item.imagePath) {
            return `../../public/${item.imagePath}`;
        } else {
            return "";
        }
    }
    
    
}
