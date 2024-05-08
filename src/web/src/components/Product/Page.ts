import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RouterPage } from "../utils/RouterPage";

type SwitchPageFunction = (route: RouterPage) => void;

@customElement("product-page")
export class ProductPage extends LitElement {
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    public static styles = css`
        /* Styles for your product page */
        :host {
            display: block;
            max-width: 800px;
            margin: auto;
            font-family: Arial, sans-serif;
        }
        .product-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            padding: 20px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        .image-container img {
            width: 100%;
            border-radius: 5px;
        }
        .details-container {
            display: flex;
            flex-direction: column;
        }
        .price {
            font-size: 24px;
            color: green;
        }
        .old-price {
            font-size: 20px;
            text-decoration: line-through;
            color: #666;
        }
        .button {
            padding: 10px 20px;
            background-color: blue;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }

        .icon {
            height: 12px;
            width: 12px;
        }

        .breadcrumb {
            padding-top: 1rem;
            padding-bottom: 1rem;
        }
    `;

    protected render(): TemplateResult {
        return html`
            <div>
                <div class="breadcrumb">
                    <a>Home</a>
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
                    <a>Merchandise</a>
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
                    <a>Accessories</a>
                </div>
                <div class="product-container">
                    <div class="image-container">
                        <img src="/path/to/your/image.jpg" alt="Leather Patch Cap" />
                    </div>
                    <div class="details-container">
                        <h1>Leather Patch Cap</h1>
                        <span class="price">€26.00</span>
                        <span class="old-price">€30.00</span>
                        <div>
                            <label for="size-select">Choose Size</label>
                            <select id="size-select">
                                <option value="small">Small</option>
                                <option value="medium">Medium</option>
                                <option value="large">Large</option>
                                <option value="x-large">X-Large</option>
                            </select>
                        </div>
                        <button class="button">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    }
}
