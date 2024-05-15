import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RouterPage } from "../../utils/RouterPage";


type SwitchPageFunction = (route: RouterPage) => void;

@customElement("product-catalogue-page")
export class ProductCataloguePage extends LitElement {
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    public static styles = css``;

    protected render(): TemplateResult {
        return html`
            <div class="product-container">
                <h2>All the products</h2>
            </div>
        `;
    }
}
