import { LitElement, TemplateResult, css, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { UserService } from "../services/UserService";
import { OrderItem } from "@shared/types/OrderItem";
import { TokenService } from "../services/TokenService";
import { OrderItemService } from "../services/OrderItemService";
import { UserHelloResponse } from "@shared/responses/UserHelloResponse";
import "./Product/Page";
import "./Login/Page";
import "./Register/Page";
import "./ProductCatalogue/Page";
import "./Cart/Page";
import "./Admin/Page";
import { RouterPage } from "../utils/RouterPage";

@customElement("webshop-root")
export class Root extends LitElement {
    [x: string]: any;
    public static styles = css`
        :host {
            font-family: "Poppins", sans-serif;
        }

        .service {
            background-color: rgb(54, 62, 152);
            color: white;
            text-align: center;
        }
        .footer-section {
            display: inline-block;
            margin: 70px;
        }
        .footer {
        }

        .order-item {
            display: inline-block;
            /* Afgeronde hoeken voor de order-item */
            padding: 70px; /* Ruimte binnen de order-item */
            margin: 70px; /* Ruimte tussen de order-items */
            background-image: url("/public/assets/img/gamePicture.png");
            background-repeat: no-repeat;
            background-size: cover; /* Gebruik 'contain' als je wilt dat de hele afbeelding zichtbaar is */
            background-position: center center;
        }
        .item-container {
            display: block; /* Verander dit in 'block' als '.order-item' de container is voor individuele items */
            text-align: center; /* Dit zal de 'Shop Now' knop centreren */
            background-color: white;
            border: 8px solid black;
            border-radius: 10px;
            padding: 70px;
            margin: 70px auto; /* Dit zorgt ervoor dat '.order-item' gecentreerd wordt als het een block-level element is */
            background-image: url("/public/assets/img/homepageAchtergrond.png");
            background-repeat: no-repeat;
            background-size: cover; /* Gebruik 'contain' als je wilt dat de hele afbeelding zichtbaar is */
            background-position: center center;
        }

        .shop-button {
            display: inline-block; /* Dit zorgt ervoor dat de knop zijn width behoudt en gecentreerd kan worden met 'text-align' */
            padding: 15px 30px;
            background-color: red;
            color: white;
            font-size: 1.5em;
            margin-top: 20px;
            border: none;
            cursor: pointer;
            text-transform: uppercase;
            border-radius: 5px;
        }
        .search {
            display: flex; /* Zorgt ervoor dat de input en de knop naast elkaar worden weergegeven */
        }

        .button-container {
            display: flex;
            justify-content: center; /* Horizontaal centreren */
            margin: 20px 0; /* Voeg wat verticale marge toe */
        }

        .search input[type="text"] {
            margin-right: 20px; /* Voeg wat ruimte toe tussen de input en de knop */
            padding: 15px;
            width: 280px;
        }

        header {
            background-color: #fbfbfa;
            padding: 10px;
            justify-content: center; /* Horizontaal centreren */
            align-items: center;
        }

        main {
            padding: 10px;
        }

        .copyright {
            background-color: #ecae20;
            padding: 10px;
            text-align: center;
        }

        nav {
            display: flex;
            align-items: center;
            gap: 10px;
        }

        nav .logo img {
            width: auto;
            height: 130px;
            cursor: pointer;
        }

        .form {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .form label {
            display: block;
            margin-bottom: 5px;
        }
        .navbar {
            background-color: rgb(54, 62, 152); /* Blauwe achtergrondkleur */
            overflow: hidden; /* Om ervoor te zorgen dat de inhoud niet uitsteekt */
            border-radius: 8px;
            margin-right: 40px;
            padding: 4px 10px;
        }
        .navbar a {
            float: left; /* Laat de links naast elkaar uitlijnen */
            display: flex; /* Maakt de links een blok element */
            color: white; /* Tekstkleur wit */
            text-align: center; /* Centreer de tekst */
            padding: 14px 20px; /* Ruimte binnen de links */
            text-decoration: none; /* Geen onderstreping onder de links */
            justify-content: space-between;

            .items-container {
                background-color: rgb(54, 62, 152);
            }
        }
    `;

    @state()
    private _currentPage: RouterPage = RouterPage.Home;

    @state()
    private _isLoggedIn: boolean = false;

    @state()
    private _orderItems: OrderItem[] = [];

    @state()
    public _cartItemsCount: number = 0;

    @state()
    public _currentProductId: string = "";

    public setCurrentProductId(id: string): void {
        this._currentProductId = id;
    }

    private _userService: UserService = new UserService();
    private _orderItemService: OrderItemService = new OrderItemService();
    private _tokenService: TokenService = new TokenService();

    public async connectedCallback(): Promise<void> {
        super.connectedCallback();

        await this.getWelcome();
        await this.getOrderItems();
    }

    /**
     * Check if the current token is valid and update the cart item total
     */
    private async getWelcome(): Promise<void> {
        const result: UserHelloResponse | undefined = await this._userService.getWelcome();

        if (result) {
            this._isLoggedIn = true;
            this._cartItemsCount = result.cartItems?.length || 0;
        }
    }

    /**
     * Get all available order items
     */
    private async getOrderItems(): Promise<void> {
        const result: OrderItem[] | undefined = await this._orderItemService.getAllfake();

        if (!result) {
            return;
        }

        this._orderItems = result;
    }

    /**
     * Handler for the cart button
     */
    private async clickCartButton(): Promise<void> {
        const result: UserHelloResponse | undefined = await this._userService.getWelcome();

        if (!result) {
            return;
        }

        this._cartItemsCount = result.cartItems?.length || 0;

        alert(
            `Hallo ${result.email}!\r\n\r\nJe hebt de volgende producten in je winkelmandje:\r\n- ${
                result.cartItems?.join("\r\n- ") || "Geen"
            }`
        );
    }

    /**
     * Handler for the logout button
     */
    private async clickLogoutButton(): Promise<void> {
        await this._userService.logout();

        this._tokenService.removeToken();

        this._isLoggedIn = false;
    }

    /**
     * Handler for the "Add to cart"-button
     *
     * @param orderItem Order item to add to the cart
     */
    private async addItemToCart(orderItem: OrderItem): Promise<void> {
        const result: number | undefined = await this._userService.addOrderItemToCart(orderItem.id);

        if (!result) {
            return;
        }

        this._cartItemsCount = result;
    }

    /**
     * Renders the components
     */
    protected render(): TemplateResult {
        let contentTemplate: TemplateResult;
        console.log(this._currentPage);

        switch (this._currentPage) {
            case RouterPage.Login:
                contentTemplate = this.renderLogin();
                break;
            case RouterPage.Register:
                contentTemplate = this.renderRegister();
                break;
            case RouterPage.ProductPage:
                contentTemplate = this.renderProductPage();
                break;
            case RouterPage.ProductCataloguePage:
                contentTemplate = this.renderProductCataloguePage();
                break;
            case RouterPage.CartPage:
                contentTemplate = this.renderCartPage();
                break;
            case RouterPage.AdminPage:
                contentTemplate = this.renderAdminPage();
                break;
            default:
                contentTemplate = this.renderHome();
        }

        return html`
            <header>
                <nav>
                    <div
                        class="logo"
                        @click=${(): void => {
                            this._currentPage = RouterPage.Home;
                        }}
                    >
                        <img src="/assets/img/logo.png" alt="Logo" />
                    </div>

                    <div
                        class="navbar"
                        @click=${(): void => {
                            this.switchPage(RouterPage.AdminPage);
                        }}
                    >
                        <a href="#">Admin</a>
                    </div>

                    <div
                        class="navbar"
                        @click=${(): void => {
                            this._currentPage = RouterPage.Home;
                        }}
                    >
                        <a href="#">Home</a>
                    </div>
                    <div
                        class="navbar"
                        @click=${(): void => {
                            this.switchPage(RouterPage.ProductPage);
                        }}
                    >
                        <a href="#">Products</a>
                    </div>
                    <div
                        class="navbar"
                        @click=${(): void => {
                            this.switchPage(RouterPage.ProductCataloguePage);
                        }}
                    >
                        <a href="#">catalogue page</a>
                    </div>
                    <div
                        class="navbar"
                        @click=${(): void => {
                            this.switchPage(RouterPage.CartPage);
                        }}
                    >
                        <a href="#">News</a>
                    </div>
                    <div
                        class="navbar"
                        @click=${(): void => {
                            this.switchPage(RouterPage.CartPage);
                        }}
                    >
                        <a href="#">shopping cart</a>
                    </div>
                    <div
                        class="navbar"
                        @click=${(): void => {
                            this.switchPage(RouterPage.Login);
                        }}
                    >
                        <a href="#">login</a>
                    </div>
                    <div
                        class="navbar"
                        @click=${(): void => {
                            this.switchPage(RouterPage.Register);
                        }}
                    >
                        <a href="#">sign up</a>
                    </div>
                    ${this._isLoggedIn ? html`<li><a href="#">Profiel</a></li>` : nothing}
                    ${this._isLoggedIn ? html`<li><a href="#">Uitloggen</a></li>` : nothing}

                    <div class="search">
                        <input type="text" placeholder="Search..." />
                        <button type="submit">Search</button>
                    </div>

                    <!-- ${this.renderLoginInNav()} ${this.renderRegisterInNav()} ${this.renderCartInNav()} -->
                    ${this.renderLogoutInNav()}
                </nav>
            </header>
            <main>${contentTemplate}</main>

            <footer class="service">
                <div class="footer">
                    <div class="footer-section">
                        <h3>shop</h3>
                        <ul>
                            <li><a href="#"></a>dgsedgfsxfz</li>
                            <li><a href="#"></a>dsxbgc</li>
                            <li><a href="#"></a>rehfdhgfc</li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h3>Privacy</h3>
                        <ul>
                            <li><a href="#"></a>dfgsgxedc</li>
                            <li><a href="#"></a>dsgdxcsdxv</li>
                            <li><a href="#"></a>sgdxvcxv</li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h3>customer service</h3>
                        <ul>
                            <li><a href="#"></a>dfsgxdf</li>
                            <li><a href="#"></a>fsdgvdc</li>
                            <li><a href="#"></a>sedgvsdxgvx</li>
                        </ul>
                    </div>
                </div>
                <footer class="copyright">Copyright &copy; Luca Stars 2024</footer>
            </footer>
        `;
    }

    private renderProductPage(): TemplateResult {
        return html`<product-page .switchPage="${this.switchPage.bind(this)}"></product-page>`;
    }

    private renderAdminPage(): TemplateResult {
        return html`<admin-page .switchPage="${this.switchPage.bind(this)}"></admin-page>`;
    }

    private renderProductCataloguePage(): TemplateResult {
        return html`<product-catalogue-page
            .switchPage="${this.switchPage.bind(this)}"
            .setCurrentProductId="${this._currentProductId}"
        ></product-catalogue-page>`;
    }

    private renderCartPage(): TemplateResult {
        return html`<cart-page .switchPage="${this.switchPage.bind(this)}"></cart-page>`;
    }

    private renderLogin(): TemplateResult {
        return html`<login-page .switchPage="${this.switchPage.bind(this)}"></login-page>`;
    }

    private renderRegister(): TemplateResult {
        return html`<register-page .switchPage="${this.switchPage.bind(this)}"></register-page>`;
    }

    public switchPage(route: RouterPage): void {
        this._currentPage = route;
        console.log(route);
    }

    /**
     * Renders the home page, which contains a list of all order items.
     */
    private renderHome(): TemplateResult {
        const orderItems: TemplateResult[] = this._orderItems.map((e) => this.renderOrderItem(e));

        if (orderItems.length === 0) {
        }

        return html`
            <header>
                <h1>Welkom op de Luca Stars webshop!</h1>

                ${this._isLoggedIn
                    ? nothing
                    : html`<p>
                          Je moet ingelogd zijn om producten aan je winkelmandje toe te kunnen voegen!
                      </p>`}

                <!-- <div class="items-container"> -->
                <div class="item-container">
                    <div class="order-item">${orderItems}</div>
                    <button
                        class="shop-button"
                        @click=${(): void => {
                            this.switchPage(RouterPage.ProductCataloguePage);
                        }}
                    >
                        Shop Now
                    </button>
                </div>
                <!-- </div> -->
            </header>
        `;
    }

    /**
     * Renders a single order item
     *
     * @param orderItem Order item to render
     */
    private renderOrderItem(orderItem: OrderItem): TemplateResult {
        const imageUrl: string = orderItem.imageURLs?.[0] ?? "fallback-image-url.jpg"; // Voeg je fallback image URL hier toe
        return html`
            <div class="order-item">
                <div class="item-image">
                    <img src="${imageUrl}" alt="${orderItem.name}" />
                </div>
                <div class="item-details">
                    <h2>${orderItem.name}</h2>
                    <p>${orderItem.description}</p>
                    <p class="price">€${orderItem.price}</p>
                    ${this._isLoggedIn
                        ? html`<button
                              @click=${async (): Promise<void> => await this.addItemToCart(orderItem)}
                          >
                              Toevoegen aan winkelmandje
                          </button>`
                        : nothing}
                </div>
            </div>
        `;
    }

    /**
     * Renders the login button in the navigation
     */
    private renderLoginInNav(): TemplateResult {
        if (this._isLoggedIn) {
            return html``;
        }

        return html`<div
            @click=${(): void => {
                this.switchPage(RouterPage.Login);
            }}
        >
            <button>Inloggen</button>
        </div>`;
    }

    /**
     * Renders the register button in the navigation
     */
    private renderRegisterInNav(): TemplateResult {
        if (this._isLoggedIn) {
            return html``;
        }

        return html` <div
            @click=${(): void => {
                this.switchPage(RouterPage.Register);
            }}
        >
            <button>Registreren</button>
        </div>`;
    }

    /**
     * Renders the cart button in the navigation
     */
    private renderCartInNav(): TemplateResult {
        if (!this._isLoggedIn) {
            return html``;
        }

        return html`<div @click=${this.clickCartButton}>
            <button>Winkelmandje (${this._cartItemsCount} producten)</button>
        </div>`;
    }

    /**
     * Renders the logout button in the navigation
     */
    private renderLogoutInNav(): TemplateResult {
        if (!this._isLoggedIn) {
            return html``;
        }

        return html`
            <div @click=${this.clickLogoutButton}>
                <button>Logout</button>
            </div>
        `;
    }

    /**
     * Renders the e-mail input field with change-tracking
     */
    private renderEmail(): TemplateResult {
        return html`<div>
            <label for="email">E-mail</label>
            <input
                type="text"
                name="email"
                placeholder="test@test.nl"
                value=${this._email}
                @change=${this.onChangeEmail}
            />
        </div>`;
    }

    /**
     * Renders the password input field with change-tracking
     */
    private renderPassword(): TemplateResult {
        return html`<div>
            <label for="password">Wachtwoord</label>
            <input type="password" value=${this._password} @change=${this.onChangePassword} />
        </div>`;
    }

    /**
     * Handles changes to the e-mail input field
     */
    private onChangeEmail(event: InputEvent): void {
        this._email = (event.target as HTMLInputElement).value;
    }

    /**
     * Handles changes to the password input field
     */
    private onChangePassword(event: InputEvent): void {
        this._password = (event.target as HTMLInputElement).value;
    }

    /**
     * Handles changes to the name input field
     */
    private onChangeName(event: InputEvent): void {
        this._name = (event.target as HTMLInputElement).value;
    }
}
