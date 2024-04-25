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
        .product-container {
            padding: 20px;
            border: 1px solid #ccc;
            margin-top: 10px;
        }
    `;

    protected render(): TemplateResult {
        return html`
            <div class="product-container">
                <h2>Product Details</h2>
                <p>Product ID:</p>
                <!-- Add more product details here -->
            </div>
        `;
    }
}
