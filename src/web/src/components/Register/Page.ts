import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { UserService } from "../../services/UserService";
import { RouterPage } from "../../utils/RouterPage";

type SwitchPageFunction = (route: RouterPage) => void;

@customElement("register-page")
export class RegisterPage extends LitElement {
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    public static styles = css``;

    private _userService: UserService = new UserService();

    private async submitRegisterForm(): Promise<void> {
        // TODO: Validation

        const result: boolean = await this._userService.register({
            email: "test email",
            password: "test password",
            name: "test name",
        });

        if (result) {
            alert("Succesfully registered!");

            // this._currentPage = RouterPage.Login;
        } else {
            alert("Failed to register!");
        }
    }

    protected render(): TemplateResult {
        return html` <div class="form">
            <h2>Register</h2>

            <div>
                <button @click="${this.submitRegisterForm}" type="submit">Registreer</button>
            </div>

            <div>
                Of
                <button
                    @click="${(): void => {
                        // this._currentPage = RouterPage.Login;
                        this.switchPage(RouterPage.Login);
                    }}"
                >
                    Login
                </button>
                door hier te klikken.
            </div>
        </div>`;
    }
}
