import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { UserService } from "../../services/UserService";
import { RouterPage } from "../../utils/RouterPage";

// Type definition for the switchPage function
type SwitchPageFunction = (route: RouterPage) => void;

@customElement("login-page")
export class LoginPage extends LitElement {
    // Property to hold the function for switching pages
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    // Define CSS styles for the component
    public static styles = css`
        :host {
            font-family: "Poppins", sans-serif;
        }

        body {
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #f7f7f7;
        }

        .login-container {
            background-color: #ffffff;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            width: 100%;
            text-align: center;
            margin: auto;
            margin-bottom: 5em;
            margin-top: 5em;
        }

        .login-container h2 {
            margin-bottom: 20px;
            color: #333;
        }

        .login-container input[type="text"],
        .login-container input[type="password"] {
            width: calc(100% - 20px);
            padding: 12px;
            margin-bottom: 20px;
            border: 1px solid #ccc;
            border-radius: 5px;
            box-sizing: border-box;
        }

        .login-container input[type="submit"] {
            width: calc(100% - 20px);
            padding: 12px;
            border: none;
            border-radius: 5px;
            background-color: #3f51b5;
            color: #fff;
            cursor: pointer;
            transition: background-color 0.3s ease;
        }

        .login-container input[type="submit"]:hover {
            background-color: #303f9f;
        }

        .login-container p {
            margin-top: 20px;
            color: #666;
        }

        .login-button,
        .register-button {
            width: calc(100% - 20px);
            padding: 12px;
            border: none;
            border-radius: 5px;
            background-color: #3f51b5;
            color: #fff;
            cursor: pointer;
            transition: background-color 0.3s ease;
        }

        .login-button:hover,
        .register-button:hover {
            background-color: #303f9f;
        }

        .register-button {
            margin-top: 20px;
        }

        .login-button:hover,
        .register-button:hover {
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transform: translateY(-2px);
        }
    `;

    private _userService: UserService = new UserService();

    @state()
    private _email: string = "";

    @state()
    private _password: string = "";

    private async submitLoginForm(): Promise<void> {
        if (!this._email || !this._password) {
            alert("Email and password are required.");
            return;
        }

        const result: boolean = await this._userService.login({
            email: this._email,
            password: this._password,
        });

        if (result) {
            window.location.reload();
        } else {
            alert("Failed to login!");
        }
    }

    private handleInputChange(e: Event): void {
        const target: HTMLInputElement = e.target as HTMLInputElement;
        if (target.name === "email") {
            this._email = target.value;
        } else if (target.name === "password") {
            this._password = target.value;
        }
    }

    protected render(): TemplateResult {
        return html`
            <div class="login-container">
                <h2>Login</h2>
                <div>
                    <input
                        type="text"
                        name="email"
                        placeholder="Email"
                        @input="${this.handleInputChange}"
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        @input="${this.handleInputChange}"
                        required
                    />
                    <button @click="${this.submitLoginForm}" class="login-button" type="submit">Login</button>
                </div>

                <div>
                    <button
                        @click="${(): void => this.switchPage(RouterPage.Register)}"
                        class="register-button"
                    >
                        Register
                    </button>
                </div>
            </div>
        `;
    }
}
