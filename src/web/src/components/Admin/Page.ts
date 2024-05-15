import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RouterPage } from "../../utils/RouterPage";

type SwitchPageFunction = (route: RouterPage) => void;

@customElement("admin-page")
export class AdminPage extends LitElement {
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    public static styles = css``;

    protected render(): TemplateResult {
        return html`
            <div>
                <h2>Admin page</h2>
            </div>
        `;
    }
}
