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

    // Property to hold the function for setting current product ID
    @property({ type: Function })
    public setCurrentProductId!: (id: number) => void;

    // State to hold the list of order items
    @state()
    private orderItems: OrderItem[] = [];

    @property({ type: Number })
    public selectedCategory?: 1 | 2;

    @property({ type: Function })
    public setCategory!: (category: 1 | 2) => void;

    private async handleCategoryClick(categoryId?: 1 | 2): Promise<void> {
        await this.loadOrderItems(categoryId);
    }

    private _productService: ProductService = new ProductService();

    // Define CSS styles for the component
    public static styles = css`
        .category-filter {
            text-align: left;
            margin-bottom: 20px;
            border-radius: 8px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            max-width: 300px;
            border-radius: 15px;
            position: absolute;
            width: 180px;
        }

        .category-filter h3 {
            padding: 10px;
        }

        .categories {
            list-style: none;
            padding: 0;
            margin-bottom: 2em;
        }

        .category-item {
            position: relative;
            padding: 5px;
            color: #333;
            cursor: pointer;
            transition: color 0.3s ease;
        }

        .category-item.all {
            color: #3f51b5;
        }

        .category-item.selected {
            color: #0264cc;
            font-weight: bold;
        }

        .category-item:hover {
            color: #0264cc;
        }

        .dropdown-button {
            position: absolute;
            top: 50%;
            right: 0;
            transform: translateY(-50%);
            border: none;
            background: none;
            cursor: pointer;
            font-size: 14px;
            color: #333;
            padding: 0 5px;
            transition: color 0.3s ease;
        }

        .dropdown-button:hover {
            color: #3f51b5;
        }

        /* Product Grid Styles */
        .product-grid {
            display: grid;
            grid-template-columns: repeat(
                auto-fill,
                minmax(200px, 1fr)
            ); /* Dynamic columns based on available space */
            gap: 2rem; /* Gap between product cards */
            margin-left: 200px; /* Adjust as necessary for your layout */
            margin-bottom: 10em; /* Bottom margin */
            justify-content: center; /* Center the product grid */
        }

        /* Product Card Styles */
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
    `;

    // method called after the component is first rendered
    protected firstUpdated(): Promise<void> {
        console.log(this.selectedCategory);
        return this.loadOrderItems(this.selectedCategory);
    }

    // Method to load order items from the service
    private async loadOrderItems(categoryId?: 1 | 2): Promise<void> {
        const result: OrderItem[] | undefined = await this._productService.getAll(categoryId);
        if (result) {
            this.orderItems = result;
            this.selectedCategory = categoryId;
        } else {
            console.error("Failed to fetch order items");
        }
    }

    private handleProductClick(id: number): void {
        console.log(id);
        this.setCurrentProductId(id);
        this.switchPage(RouterPage.ProductPage);
    }

    // Render method to define the component's HTML structure
    protected render(): TemplateResult {
        return html`
            <div class="category-filter">
                <h3>Filters</h3>
                <ul class="categories">
                    <li
                        class="category-item all ${this.selectedCategory === undefined ? "selected" : ""}"
                        @click=${(): Promise<void> => this.handleCategoryClick()}
                    >
                        All <button class="dropdown-button">▼</button>
                    </li>
                    <li
                        class="category-item ${this.selectedCategory === 1 ? "selected" : ""}"
                        @click=${(): Promise<void> => this.handleCategoryClick(1)}
                    >
                        Games <button class="dropdown-button">▼</button>
                    </li>
                    <li
                        class="category-item ${this.selectedCategory === 2 ? "selected" : ""}"
                        @click=${(): Promise<void> => this.handleCategoryClick(2)}
                    >
                        Merchandise <button class="dropdown-button">▼</button>
                    </li>
                </ul>
            </div>

            <div class="product-grid">
                ${this.orderItems.map(
                    (item) => html`
                        <div
                            @click="${(): void => {
                                this.handleProductClick(item.id);
                            }}"
                            onC
                            class="product-card"
                        >
                            <img
                                class="product-image"
                                src="${this.getImageUrl(item)}"
                                alt="${item.name}"
                            />
                            <h3>${item.name}</h3>
                            <p>${item.description}</p>
                            <p><strong>€${item.price}</strong></p>
                        </div>
                    `
                )}
            </div>
        `;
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
}
