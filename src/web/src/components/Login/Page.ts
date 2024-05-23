import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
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

    // Instance of UserService to handle user login
    private _userService: UserService = new UserService();

    // Method to handle the form submission for user login
    private async submitLoginForm(): Promise<void> {
        // TODO: Add form validation

        // Simulate form data, should be replaced with actual form data
        const result: boolean = await this._userService.login({
            email: "test email",
            password: "test password",
        });

        // Check the result of the login attempt
        if (result) {
            alert("Successfully logged in!");
            // Switch to the home page after successful login
            // this._currentPage = RouterPage.Home;
        } else {
            alert("Failed to login!");
        }
    }

    // Render method to define the component's HTML structure
    protected render(): TemplateResult {
        return html`
            <div class="login-container">
                <h2>Login</h2>
                <div>
                    <!-- Input fields for username and password -->
                    <input type="text" name="username" placeholder="Username" required />
                    <input type="password" name="password" placeholder="Password" required />
                    
                    <!-- Button to submit the login form -->
                    <button @click="${this.submitLoginForm}" class="login-button" type="submit">
                        Login
                    </button>
                </div>

                <div>
                    <!-- Button to switch to the registration page -->
                    <button
                        @click="${(): void => {
                            this.switchPage(RouterPage.Register);
                        }}"
                        class="register-button"
                    >
                        Register
                    </button>
                </div>
            </div>
        `;
    }
}

