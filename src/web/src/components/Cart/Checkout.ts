import { LitElement, html, css, TemplateResult } from "lit";
import { customElement } from "lit/decorators.js";

@customElement("checkout-page")
export class CheckoutPage extends LitElement {
    public static styles = css`
        /* Your styles here */
    `;

    protected render(): TemplateResult {
        return html`
            <div>
                <h1>Checkout Page</h1>
                <p>Test test test</p>
            </div>
        `;
    }
}

