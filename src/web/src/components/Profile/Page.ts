import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { UserService } from "../../services/UserService";
import { UserData } from "@shared/types";
import { RouterPage } from "../../utils/RouterPage";
import { TokenService } from "../../services/TokenService";

type SwitchPageFunction = (route: RouterPage) => void;

@customElement("profile-page")
export class ProfilePage extends LitElement {
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    @property({ type: String })
    public name: string = "";

    @property({ type: String })
    public email: string = "";

    @property({ type: String })
    public authorizationLevel: string = "";

    @property({ type: Boolean })
    public isLoading: boolean | undefined = false;

    @property({ type: Array })
    public userdata: UserData[] = [];

    @property({ type: Number })
    public _cartItemsCount: number = 0;

    @property({ type: Boolean })
    private _isLoggedIn: boolean = false;

    private _UserService: UserService = new UserService();
    private _tokenService: TokenService = new TokenService();

    private async clickLogout(): Promise<void> {
        await this._UserService.logout();

        this._tokenService.removeToken();
        sessionStorage.removeItem("cart");

        this._isLoggedIn = false;
        this._cartItemsCount = 0;
    }

    public connectedCallback(): void {
        super.connectedCallback();
        void this.fetchDataUser();
    }

    private async fetchDataUser(): Promise<void> {
        try {
            this.isLoading = true;

            const data: any = await this._UserService.getUserData();
            console.log(data);

            this.isLoading = false;

            this.name = data[0].name;
            this.email = data[0].email;
            this.authorizationLevel = data[0].authorizationLevel;

            console.log(data);
        } catch (error) {
            console.error("Fetch error:", error);
            this.isLoading = false;
        }
    }

    private updateName(event: Event): void {
        const input: HTMLInputElement = event.target as HTMLInputElement;
        this.name = input.value;
    }

    private updateEmail(event: Event): void {
        const input: HTMLInputElement = event.target as HTMLInputElement;
        this.email = input.value;
    }

    private async updateUserData(): Promise<void> {
        try {
            this.isLoading = true;

            await this._UserService.updateUserData({ name: this.name, email: this.email });
            console.log("User data updated successfully");

            this.isLoading = false;
        } catch (error) {
            console.error("Update error:", error);
            this.isLoading = false;
        }
    }

    private async deleteUser(): Promise<void> {
        try {
            this.isLoading = true;

            await this._UserService.deleteUser();
            console.log("User deleted successfully");

            this.isLoading = false;
            await this.clickLogout(); // Log out the user after deleting the account
            window.location.reload(); // Force page reload
        } catch (error) {
            console.error("Delete error:", error);
            this.isLoading = false;
        }
    }

    public static styles = css`
        :host {
            font-family: "Poppins", sans-serif;
        }

        .heading {
            font-size: 28px;
            font-weight: 600;
            color: #373e98;
            border-bottom: 1px solid #f0eeed;
            padding: 20px 60px;
            display: flex;
            align-items: center;
            gap: 20px;
        }
        .profile-container {
            background-color: #ffffff;
            padding: 90px;
            border-radius: 8px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            max-width: 400px;
            width: 100%;
            text-align: center;
            margin: auto;
            margin-bottom: 5em;
            margin-top: 5em;
        }
        .profile-info {
            text-align: center;
        }
        .profile-info h2 {
            margin: 10px 0;
            color: #333;
        }
        .profile-info p {
            margin: 5px 0;
            color: #666;
        }
        .profile-info .authorization {
            font-weight: bold;
            color: #007bff;
        }
        .profile-image {
            width: 40px;
            height: 40px;
        }
        .main-content {
            display: flex;
            flex-wrap: wrap;
            padding: 20px 60px;
            gap: 20px;
        }
        .login-container h2 {
            margin-bottom: 20px;
            color: #333;
        }
        .form-group {
            margin-bottom: 20px;
        }
        .form-group label {
            display: block;
            margin-bottom: 5px;
            color: #333;
        }
        .form-group input {
            width: 100%;
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 4px;
        }
        .form-group input[readonly] {
            background-color: #f0f0f0;
            color: #888;
        }
        .save-button {
            background-color: #007bff;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
        }
        .save-button:hover {
            background-color: #0056b3;
        }
        .delete-button {
            background-color: #ff0000;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            margin-top: 10px;
        }
        .delete-button:hover {
            background-color: #cc0000;
        }
    `;

    protected render(): TemplateResult {
        return html`
            <div class="navlinks">
                <a href="./" id="navlink">Home</a> <ion-icon name="chevron-forward-outline"></ion-icon>Profile
            </div>
            <h1 class="heading">
                <img src="/assets/img/profile-logo.png" alt="Profile" class="profile-image" />
                Profile
            </h1>
            <div class="profile-container">
                <h2>Gegevens</h2>
                <div class="form-group">
                    <label for="name">Name:</label>
                    <input type="text" id="name" .value=${this.name} @input=${this.updateName} />
                </div>
                <div class="form-group">
                    <label for="email">Email:</label>
                    <input type="email" id="email" .value=${this.email} @input=${this.updateEmail} />
                </div>
                <div class="form-group">
                    <label for="authorizationLevel">Authorization Level:</label>
                    <input type="text" id="authorizationLevel" .value=${this.authorizationLevel} readonly />
                </div>
                <button class="save-button" @click=${this.updateUserData}>Save</button>
                <button class="delete-button" @click=${this.deleteUser}>Delete Account</button>
            </div>
        `;
    }
}
