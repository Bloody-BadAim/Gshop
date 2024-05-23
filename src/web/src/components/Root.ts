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
   body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    min-height: 100vh;
    background-color: #f7f7f7;
}

header {
    width: 100%;
    background-color: #fbfbfa;
    padding: 10px 20px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

h1 {
    margin: 10px 0;
}

.home-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 20px;
    width: 100%;
}

.home-section p {
    font-weight: bold;
    letter-spacing: 1px;
}

.items-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px;
    margin: 20px 0;
}

.item-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 20px 0;
}

.order-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 20px;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    background-color: white;
    max-width: 300px;
    width: 100%;
}

.order-item:hover {
    transform: scale(1.1); /* Scale effect on hover */
}

.order-item .item-image img {
    width: 100%; /* Occupy the entire width of the container */
    height: auto; /* Maintain aspect ratio */
    border-radius: 8px; /* Rounded corners */
    cursor: pointer; /* Pointer cursor on hover */
}

.order-item .item-details {
    text-align: center;
}

.order-item .item-details h2 {
    margin: 10px 0; /* Margin around the heading */
    font-size: 1.2em;
    color: #333;
}

.order-item .item-details p {
    font-size: 0.9em;
    color: #666;
    margin: 5px 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 100%; /* Ensure the element respects its container's width */
}

.order-item .item-details .price {
    font-size: 1em;
    color: #ffffff;
    background-color: #3f51b5;
    padding: 8px 12px;
    border-radius: 8px;
    display: inline-block;
    font-weight: bold;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    border: 2px solid #3f51b5;
}

.order-item .item-details button {
    margin-top: 10px;
    padding: 8px 16px;
    background-color: #3f51b5;
    color: #ffffff;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.order-item .item-details button:hover {
    background-color: #2e3b8a;
}

.shop-button {
    display: inline-block;
    padding: 10px 20px;
    background-color: #ecae20;
    color: white;
    font-size: 1.2em;
    margin-top: 20px;
    border: none;
    cursor: pointer;
    text-transform: uppercase;
    border-radius: 5px;
    transition: background-color 0.3s ease, transform 0.3s ease;
}

.shop-button:hover {
    background-color: #d2a017;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.shop-button-container {
    display: flex;
    justify-content: center;
    width: 100%;
}

.service {
    background-color: #3f51b5;
    color: white;
    text-align: center;
    padding: 20px;
    width: 100%;
}

.footer-section {
    display: inline-block;
    margin: 20px;
}

.footer {
    text-align: center;
    padding: 20px;
    background-color: #3f51b5;
    color: white;
    width: 100%;
}

.copyright {
    background-color: #ecae20;
    padding: 10px;
    text-align: center;
    color: white;
    width: 100%;
}

.search {
    display: flex;
    justify-content: center;
    margin: 0 20px;
    align-items: center; /* Center the elements vertically */
}

.search input[type="text"] {
    padding: 10px;
    width: 200px;
    border: 1px solid #ccc;
    border-radius: 5px 0 0 5px; /* Rounded corners on the left */
    outline: none; /* Remove outline */
    font-size: 1em;
    transition: border-color 0.3s ease; /* Smooth border transition */
}

.search input[type="text"]:focus {
    border-color:  #d2a017; /* Change border color on focus */
}

.search button {
    padding: 10px 20px;
    background-color:  #d2a017;
    color: white;
    border: none;
    border-radius: 0 5px 5px 0; /* Rounded corners on the right */
    cursor: pointer;
    font-size: 1em;
    transition: background-color 0.3s ease, transform 0.3s ease; /* Smooth background and transform transition */
}

.search button:hover {
    background-color: #d2a017; /* Darker shade on hover */
    transform: translateY(-2px); /* Slight upward movement on hover */
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2); /* Box shadow on hover */
}

.button-container {
    display: flex;
    justify-content: center;
    margin: 20px 0;
}

main {
    padding: 10px;
    width: 100%;
}

nav {
    display: flex;
    align-items: center;
    gap: 10px;
    background-color: #3f51b5;
    padding: 10px;
    border-radius: 8px;
    margin: 20px 0;
    width: 100%;
}

nav .logo img {
    width: auto;
    height: 100px;
    cursor: pointer;
}

nav a {
    color: white;
    text-align: center;
    padding: 10px 15px;
    text-decoration: none;
    transition: background-color 0.3s ease;
    border-radius: 5px;
}

nav a:hover {
    background-color: #2e3b8a;
}

.form {
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.form label {
    margin-bottom: 5px;
}

.navbar {
    background-color: #3f51b5;
    overflow: hidden;
    border-radius: 8px;
    padding: 4px 10px;
    width: 100%;
}

.navbar a {
    float: left;
    display: flex;
    align-items: center;
    color: white;
    text-align: center;
    padding: 14px 20px;
    text-decoration: none;
    transition: background-color 0.3s ease;
}

.navbar a:hover {
    background-color: #2e3b8a;
}


    `;

    @state()
    private _currentPage: RouterPage = RouterPage.ProductCataloguePage;

    @state()
    private _isLoggedIn: boolean = false;

    @state()
    private _orderItems: OrderItem[] = [];

    @state()
    public _cartItemsCount: number = 0;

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
    
        return html`
            <section class="home-section">
                <h1>Welcome to the Luca Stars webshop!</h1>
    
                ${this._isLoggedIn
                    ? nothing
                    : html`<p>Top selling games</p>`}
    
                <div class="items-container">
                    ${orderItems}
                </div>
                <div class="shop-button-container">
                    <button
                        class="shop-button"
                        @click=${(): void => {
                            this.switchPage(RouterPage.ProductCataloguePage);
                        }}
                    >
                        Shop Now
                    </button>
                </div>
            </section>
        `;
    }
    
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
                        ? html`<button @click=${async (): Promise<void> => await this.addItemToCart(orderItem)}>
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
