import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { UserService } from "../../services/UserService";
import { RouterPage } from "../../utils/RouterPage";

// Type definition for the switchPage function
type SwitchPageFunction = (route: RouterPage) => void;

@customElement("register-page")
export class RegisterPage extends LitElement {
    // Property to hold the function for switching pages
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    // Define CSS styles for the component
    public static styles = css`
        :host {
            font-family: "Poppins", sans-serif;
        }

        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            background-color: #f7f7f7;
        }

        .register-container {
            background-color: #ffffff;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            width: 100%;
            text-align: center;
            margin: auto;
            margin-bottom: 5em;
            margin-top: 2em;
        }

        .register-container h2 {
            margin-bottom: 20px;
            color: #333;
        }

        .register-container input[type="text"],
        .register-container input[type="password"],
        .register-container input[type="date"] {
            width: calc(100% - 20px);
            padding: 12px;
            margin-bottom: 20px;
            border: 1px solid #ccc;
            border-radius: 5px;
            box-sizing: border-box;
        }

        .register-container input[type="submit"] {
            width: calc(100% - 20px);
            padding: 12px;
            border: none;
            border-radius: 5px;
            background-color: #3f51b5;
            color: #fff;
            cursor: pointer;
            transition: background-color 0.3s ease;
        }

        .register-container input[type="submit"]:hover {
            background-color: #303f9f;
        }

        .register-container p {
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
            margin-bottom: 10px;
        }

        .login-button:hover,
        .register-button:hover {
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            transform: translateY(-2px);
        }
    `;

    private _userService: UserService = new UserService();

    @property({ type: String }) public email = "";
    @property({ type: String }) public firstName = "";
    @property({ type: String }) public lastName = "";
    @property({ type: String }) public password = "";
    @property({ type: String }) public repeatPassword = "";

    private async submitRegisterForm(): Promise<void> {
        if (this.password !== this.repeatPassword) {
            alert("Passwords do not match!");
            return;
        }

        const result: boolean = await this._userService.register({
            email: this.email,
            password: this.password,
            name: `${this.firstName} ${this.lastName}`,
        });

        if (result) {
            alert("Successfully registered!");
            this.switchPage(RouterPage.Login);
        } else {
            alert("Failed to register!");
        }
    }

    private handleInputChange(e: Event): void {
        const target: any = e.target as HTMLInputElement;
        this[target.name as keyof this] = target.value;
    }

    protected render(): TemplateResult {
        return html`
            <div class="register-container">
                <h2>Register</h2>

                <div>
                    <input
                        type="text"
                        name="email"
                        placeholder="E-mail"
                        @input="${this.handleInputChange}"
                        required
                    />
                    <input
                        type="text"
                        name="firstName"
                        placeholder="First name"
                        @input="${this.handleInputChange}"
                        required
                    />
                    <input
                        type="text"
                        name="lastName"
                        placeholder="Last name"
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
                    <input
                        type="password"
                        name="repeatPassword"
                        placeholder="Repeat password"
                        @input="${this.handleInputChange}"
                        required
                    />

                    <button @click="${this.submitRegisterForm}" class="register-button" type="submit">
                        Register
                    </button>
                </div>

                <div>
                    <button @click="${(): void => this.switchPage(RouterPage.Login)}" class="login-button">
                        Login
                    </button>
                </div>
            </div>
        `;
    }
}
