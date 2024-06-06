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
    `;

    protected render(): TemplateResult {
        return html`
          <div class="navlinks">
                <a href="./" id="navlink">Home</a> <ion-icon name="chevron-forward-outline"></ion-icon>Profile
            </div>
        <h1 class="heading">
        <img src="/assets/img/profile-logo.png" alt="Profile" class="profile-image" />
        Profile
        </h1>  <div class="profile-container">
                        
                        <div class="main-content">
                            <h2>${this.name}</h2>
                            <p>${this.email}</p>
                            <p class="authorization">Authorization Level: ${this.authorizationLevel}</p>
                            
                        </div>
                    
            </div>
        `;
    }
}
