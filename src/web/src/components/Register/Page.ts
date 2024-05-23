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

        .lregister-container p {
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

    // Instance of UserService to handle user registration
    private _userService: UserService = new UserService();

    // Method to handle the form submission for user registration
    private async submitRegisterForm(): Promise<void> {
        // TODO: Add form validation

        // Simulate form data, should be replaced with actual form data
        const result: boolean = await this._userService.register({
            email: "test email",
            password: "test password",
            name: "test name",
        });

        // Check the result of the registration attempt
        if (result) {
            alert("Successfully registered!");
            // Switch to the login page after successful registration
            // this._currentPage = RouterPage.Login;
        } else {
            alert("Failed to register!");
        }
    }

    // Render method to define the component's HTML structure
    protected render(): TemplateResult {
        return html`
            <div class="register-container">
                <h2>Register</h2>

                <div>
                    <input type="text" name="email" placeholder="E-mail" required />
                    <input type="text" name="firstName" placeholder="First name" required />
                    <input type="text" name="lastName" placeholder="Last name" required />
                    <input type="text" name="username" placeholder="Username" required />
                    <input type="password" name="password" placeholder="Password" required />
                    <input type="password" name="repeat-password" placeholder="Repeat password" required />
                    
                    <!-- Button to submit the registration form -->
                    <button @click="${this.submitRegisterForm}" class="register-button" type="submit">Register</button>
                </div>

                <div>
                    <!-- Button to switch to the login page -->
                    <button
                        @click="${(): void => {
                            // this._currentPage = RouterPage.Login;
                            this.switchPage(RouterPage.Login);
                        }}" class="login-button"
                    >
                        Login
                    </button>
                </div>
            </div>
        `;
    }
}

