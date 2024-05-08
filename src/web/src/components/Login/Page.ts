import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { UserService } from "../../services/UserService";
import { RouterPage } from "../../utils/RouterPage";

type SwitchPageFunction = (route: RouterPage) => void;

@customElement("login-page")
export class LoginPage extends LitElement {
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    public static styles = css``;

    private _userService: UserService = new UserService();

    private async submitLoginForm(): Promise<void> {
        // TODO: Validation

        const result: boolean = await this._userService.login({
            email: "test email",
            password: "test password",
        });

        if (result) {
            alert("Succesfully logged in!");

            // await this.getWelcome();

            // this._currentPage = RouterPage.Home;
        } else {
            alert("Failed to login!");
        }
    }

    protected render(): TemplateResult {
        return html`
            <div class="form">
                <h2>Login</h2>
                <div>
                    <button @click="${this.submitLoginForm}" type="submit">Inloggen</button>
                </div>

                <div>
                    Of
                    <button
                        @click="${(): void => {
                            this.switchPage(RouterPage.Register);
                        }}"
                    >
                        Registreer
                    </button>
                    je door hier te klikken.
                </div>
            </div>
        `;
    }
}
