import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { RouterPage } from "../../utils/RouterPage";
import { OrderItem } from "@shared/types/OrderItem"; // Adjust path as necessary
import { ProductService } from "../../services/ProductService";

// Type definition for the switchPage function
type SwitchPageFunction = (route: RouterPage) => void;

@customElement("product-catalogue-page")
export class ProductCataloguePage extends LitElement {
    // Property to hold the function for switching pages
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    // State to hold the list of order items
    @state()
    private orderItems: OrderItem[] = [];

    @property({ type: Number })
    public selectedCategory?: 1 | 2 | any;

    @property({ type: String })
    public selectedType?: string;

    private _productService: ProductService = new ProductService();

    @property({ type: Function })
    public setCurrentProductId!: (id: number) => void;

    public static styles = css`
        :host {
            font-family: "Poppins", sans-serif;
        }

        .category-filter {
            text-align: left;
            margin-bottom: 20px;
            border-radius: 8px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            max-width: 300px;
            border-radius: 15px;
            position: absolute;
            width: 180px;
            padding: 20px;
        }

        .category-filter h3 {
            padding: 10px 0;
            font-size: 1.2em;
        }

        .categories {
            list-style: none;
            padding: 0;
            margin: 0 0 2em 0;
        }

        .category-item {
            padding: 10px 0;
            color: #333;
            cursor: pointer;
            transition: color 0.3s ease;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .category-item.selected {
            color: #3f51b5;
            font-weight: bold;
        }

        .category-item:hover {
            color: #0264cc;
        }

        .product-grid {
            display: grid;
            grid-template-columns: repeat(
                auto-fill,
                minmax(200px, 1fr)
            ); /* Dynamic columns based on available space */
            gap: 2rem; /* Gap between product cards */
            margin-left: 220px; /* Adjust as necessary for your layout */
            margin-bottom: 10em; /* Bottom margin */
            justify-content: center; /* Center the product grid */
        }

        .product-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            background-color: white;
            border-radius: 20px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            padding: 2em; /* Padding inside the card */
            transition: transform 0.3s ease-in-out;
            margin: 0; /* Reset margin for consistency */
        }

        .product-card:hover {
            transform: scale(1.1); /* Scale effect on hover */
        }

        .product-image {
            width: 200px; /* Fixed width */
            height: 200px; /* Fixed height */
            object-fit: cover; /* Cover the entire image area */
            border-radius: 8px; /* Rounded corners */
            cursor: pointer; /* Pointer cursor on hover */
        }
        .product-image-container {
    width: 200px; /* Fixed width */
    height: 200px; /* Fixed height */
    display: flex;
    align-items: center;
    justify-content: center;
    background-size: cover;
    background-position: center;
    border-radius: 8px; /* Rounded corners */
    cursor: pointer; /* Pointer cursor on hover */
}

.product-image-container img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 8px;
}

.product-name-overlay {
    color: white;
    font-size: 1.2em;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px;
    border-radius: 8px;
}


        .product-card h3 {
            margin: 10px 0; /* Margin around the heading */
            font-size: 1.2em;
            color: #333;
        }

        .product-card p {
            font-size: 0.9em;
            color: #666;
            margin: 5px 0;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            width: 100%; /* Ensure the element respects its container's width */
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
        }

        .shopping-cart {
            font-size: 1em;
            color: #ffffff;
            background-color: #3f51b5;
            padding: 8px 12px;
            border-radius: 8px;
            display: inline-block;
            font-weight: bold;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            border: 2px solid #3f51b5;
        }

        .type-buttons {
            display: flex;
            flex-direction: column;
            margin-top: 20px;
        }

        .type-button {
            margin-top: 10px;
            padding: 10px;
            background-color: #f0f0f0;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            transition: background-color 0.3s ease;
        }

        .type-button.selected {
            background-color: #3f51b5;
            color: #fff;
        }

        .type-button:hover {
            background-color: #3f51b5;
            color: #fff;
        }
    `;

    protected async firstUpdated(): Promise<void> {
        await this.loadOrderItems();
    }

    private async loadOrderItems(): Promise<void> {
        const result: OrderItem[] | undefined = await this._productService.getAll();
        if (result) {
            this.orderItems = result;
        } else {
            console.error("Failed to fetch order items");
        }
    }

    private async applyCategoryFilter(categoryId: number): Promise<void> {
        const result: OrderItem[] | undefined = await this._productService.getProductsByCategory(categoryId);
        if (result) {
            this.orderItems = result;
            this.selectedCategory = categoryId;
            this.selectedType = undefined;
        } else {
            console.error("Failed to fetch order items by category");
        }
    }

    private async applyTypeFilter(type: string): Promise<void> {
        const result: OrderItem[] | undefined = await this._productService.getProductsByType(type);
        if (result) {
            this.orderItems = result;
            this.selectedType = type;
        } else {
            console.error("Failed to fetch order items by type");
        }
    }

    private handleProductClick(id: number): void {
        console.log(id);
        this.setCurrentProductId(id);
        this.switchPage(RouterPage.ProductPage);
    }

    protected render(): TemplateResult {
        return html`
            <div class="category-filter">
                <h3>Filters</h3>
                <ul class="categories">
                    <li
                        class="category-item ${this.selectedCategory === undefined ? "selected" : ""}"
                        @click=${(): Promise<void> => this.loadOrderItems()}
                    >
                        All
                    </li>
                    <li
                        class="category-item ${this.selectedCategory === 1 ? "selected" : ""}"
                        @click=${(): Promise<void> => this.applyCategoryFilter(1)}
                    >
                        Games
                    </li>
                    <li
                        class="category-item ${this.selectedCategory === 2 ? "selected" : ""}"
                        @click=${(): Promise<void> => this.applyCategoryFilter(2)}
                    >
                        Merchandise
                    </li>
                </ul>
                ${this.selectedCategory === 1
                    ? html`
                        <div class="type-buttons">
                            <button
                                class="type-button ${this.selectedType === "Adventure" ? "selected" : ""}"
                                @click=${(): Promise<void> => this.applyTypeFilter("Adventure")}
                            >
                                Adventure
                            </button>
                            <button
                                class="type-button ${this.selectedType === "Steam" ? "selected" : ""}"
                                @click=${(): Promise<void> => this.applyTypeFilter("Steam")}
                            >
                                Steam
                            </button>
                            <button
                                class="type-button ${this.selectedType === "Online" ? "selected" : ""}"
                                @click=${(): Promise<void> => this.applyTypeFilter("Online")}
                            >
                                Online
                            </button>
                        </div>
                    `
                    : ""}
                ${this.selectedCategory === 2
                    ? html`
                        <div class="type-buttons">
                            <button
                                class="type-button ${this.selectedType === "Shirts" ? "selected" : ""}"
                                @click=${(): Promise<void> => this.applyTypeFilter("Shirts")}
                            >
                                Shirts
                            </button>
                            <button
                                class="type-button ${this.selectedType === "Sweatshirts" ? "selected" : ""}"
                                @click=${(): Promise<void> => this.applyTypeFilter("Sweatshirts")}
                            >
                                Sweatshirts
                            </button>
                            <button
                                class="type-button ${this.selectedType === "Hats" ? "selected" : ""}"
                                @click=${(): Promise<void> => this.applyTypeFilter("Hats")}
                            >
                                Hats
                            </button>
                            <button
                                class="type-button ${this.selectedType === "Pants" ? "selected" : ""}"
                                @click=${(): Promise<void> => this.applyTypeFilter("Pants")}
                            >
                                Pants
                            </button>
                            <button
                                class="type-button ${this.selectedType === "Shoes" ? "selected" : ""}"
                                @click=${(): Promise<void> => this.applyTypeFilter("Shoes")}
                            >
                                Shoes
                            </button>
                        </div>
                    `
                    : ""}
            </div>
    
            <div class="product-grid">
                ${this.orderItems.map(
                    (item) => {
                        const imageUrl: string
                        = this.getImageUrl(item);
                        const randomColor: string
                        = this.generateRandomColor();
                        return html`
                            <div
                                @click="${(): void => {
                                    this.handleProductClick(item.id);
                                }}"
                                class="product-card"
                            >
                                <div 
                                    class="product-image-container" 
                                    style="background-color: ${imageUrl ? "transparent" : randomColor};">
                                    ${imageUrl 
                                        ? html`<img src="${imageUrl}" alt="${item.name}" />` 
                                        : html`<div class="product-name-overlay">${item.name}</div>`}
                                </div>
                                <h3>${item.name}</h3>
                                <p>${item.description}</p>
                                <p><strong>€${item.price}</strong></p>
                            </div>
                        `;
                    }
                )}
            </div>
        `;
    }
    

    private generateRandomColor(): string {
        const letters:any = "0123456789ABCDEF";
        let color:any = "#";
        for (let i:number = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }
    
    private getImageUrl(item: OrderItem): string {
        if (item.external_product_image_url) {
            return item.external_product_image_url;
        } else if (item.imagePath) {
            return `../../public/${item.imagePath}`;
        } else {
            return ""; // Indicate that a background color should be used
        }
    }
    
}
