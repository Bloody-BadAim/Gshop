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

            this.name = data[0].name;
            this.email = data[0].email;
            this.authorizationLevel = data[0].authorizationLevel;

            console.log(data);
        } catch (error) {
            console.error("Fetch error:", error);
            this.isLoading = false;
        }
    }

    public static styles = css`
       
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
                        
                            <h2>Gegevens</h2>
                            <p>Name: ${this.name}</p>
                           <p> Email: ${this.email}</p>
                            <p class="authorization">Authorization Level: ${this.authorizationLevel}</p>
                            
                        
                    
            </div>
        `;
    }
}
