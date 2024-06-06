import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { UserService } from "../../services/UserService";
import { UserData } from "@shared/types";
import { RouterPage } from "../../utils/RouterPage";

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

    private _UserService: UserService = new UserService();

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

            this.name = data.name;
            this.email = data.email;
            this.authorizationLevel = data.authorizationLevel;

            console.log(data);
        } catch (error) {
            console.error("Fetch error:", error);
            this.isLoading = false;
        }
    }

    public static styles = css`
        .profile-container {
            display: flex;
            flex-direction: column;
            align-items: center;
            padding: 20px;
            background-color: #f5f5f5;
            border-radius: 10px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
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
    `;

    protected render(): TemplateResult {
        return html`
            <div class="profile-container">

                        <div class="profile-info">
                            <h2>${this.name}</h2>
                            <p>${this.email}</p>
                            <p class="authorization">Authorization Level: ${this.authorizationLevel}</p>
                        </div>
                    
            </div>
        `;
    }
}
