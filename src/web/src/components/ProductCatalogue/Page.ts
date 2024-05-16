import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { RouterPage } from "../../utils/RouterPage";
import { OrderItem } from "@shared/types/OrderItem"; // Adjust path as necessary
import { OrderItemService } from "../../services/OrderItemService";

type SwitchPageFunction = (route: RouterPage) => void;

@customElement("product-catalogue-page")
export class ProductCataloguePage extends LitElement {
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    @state()
    private orderItems: OrderItem[] = [];

    private orderItemService: OrderItemService = new OrderItemService();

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

            h3 {
                padding: 10px;
            }
        }

        .categories {
            list-style: none;
            padding: 0;
        }

        .category-item {
            position: relative;
            padding: 10px;
            color: #333;
            cursor: pointer;
            transition: color 0.3s ease;
        }

        .category-item.all {
            color: #3f51b5;
        }

        .category-item:hover {
            color: #3f51b5;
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
            background: #fff;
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
            margin: 5px 0; /* Margin around the paragraph */
        }

        .product-card strong {
            color: #000;
            font-size: 1em;
        }

        /* .wrapper {
            display: grid;
            grid-template-columns: 200px 200px 200px;
            margin-left: 200px;
            column-gap: 3rem;
            row-gap: 2rem;
            margin-bottom: 10em;
          
        }

        .wrapper figure:hover {
            transform: scale(1.1);
        }

        .wrapper figure {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            margin: 0;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            padding: 2em;
            transition: transform 0.3s ease-in-out;
        }

        .wrapper figcaption {
            margin-top: 0.5em;
            font-size: 14px;
            color: #333;
        }

        .wrapper img {
            width: 200px;
            height: 200px;
            object-fit: cover;
            cursor: pointer;
        }

        .wrapper .price {
            align-self: flex-start;
            margin-top: 0.2em;
            font-size: 14px;
            color: #000000;
        } */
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
            <div class="category-filter">
                <h3>Filters</h3>
                <ul class="categories">
                    <li class="category-item all">All <button class="dropdown-button">▼</button></li>
                    <li class="category-item">Games <button class="dropdown-button">▼</button></li>
                    <li class="category-item">Merchandise <button class="dropdown-button">▼</button></li>
                </ul>
            </div>

            <div class="product-grid">
                ${this.orderItems.map(
                    (item) => html`
                        <div class="product-card">
                            <img class="product-image" src="/assets/img/${item.id}.png" alt="${item.name}" />
                            <h3>${item.name}</h3>
                            <p>${item.description}</p>
                            <p><strong>€${item.price}</strong></p>
                        </div>
                    `
                )}
            </div>

            <!-- <div class="wrapper">
                <figure>
                    <img src="/assets/img/sweatshirt.png" alt="Photo 1" />
                    <figcaption>
                        <p>Sweatshirt</p>
                        <span class="price">$40.00</span>
                    </figcaption>
                </figure>

                <figure>
                    <img src="/assets/img/oversized_hoodie.png" alt="Photo 2" />
                    <figcaption>
                        <p>Oversized Hoodie</p>
                        <span class="price">$50.00</span>
                    </figcaption>
                </figure>

                <figure>
                    <img src="/assets/img/oversized_tshirt.png" alt="Photo 3" />
                    <figcaption>
                        <p>Oversized T-Shirt</p>
                        <span class="price">$30.00</span>
                    </figcaption>
                </figure>

                <figure>
                    <img src="/assets/img/pullover.png" alt="Photo 4" />
                    <figcaption>
                        <p>Pullover</p>
                        <span class="price">$45.00</span>
                    </figcaption>
                </figure>

                <figure>
                    <img src="/assets/img/tank.png" alt="Photo 5" />
                    <figcaption>
                        <p>Tank</p>
                        <span class="price">$20.00</span>
                    </figcaption>
                </figure>

                <figure>
                    <img src="/assets/img/tshirt.png" alt="Photo 6" />
                    <figcaption>
                        <p>T-Shirt</p>
                        <span class="price">$25.00</span>
                    </figcaption>
                </figure>

                <figure>
                    <img src="/assets/img/joggers.png" alt="Photo 7" />
                    <figcaption>
                        <p>Fitted Joggers</p>
                        <span class="price">$15.00</span>
                    </figcaption>
                </figure>

                <figure>
                    <img src="/assets/img/slippers.png" alt="Photo 8" />
                    <figcaption>
                        <p>Slippers</p>
                        <span class="price">$30.00</span>
                    </figcaption>
                </figure>

                <figure>
                    <img src="/assets/img/socks.png" alt="Photo 9" />
                    <figcaption>
                        <p>Basic Sandals</p>
                        <span class="price">$35.00</span>
                    </figcaption>
                </figure>


            </div> -->
        `;
    }
}
