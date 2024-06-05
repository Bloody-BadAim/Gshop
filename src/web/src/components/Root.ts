/* eslint-disable @typescript-eslint/require-await */
import { LitElement, TemplateResult, css, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { UserService } from "../services/UserService";
import { OrderItem } from "@shared/types/OrderItem";
import { TokenService } from "../services/TokenService";
import { UserHelloResponse } from "@shared/responses/UserHelloResponse";
import "./Product/Page";
import "./Login/Page";
import "./Register/Page";
import "./ProductCatalogue/Page";
import "./Cart/Page";
import "./Admin/Page";
import "./RootModal";
import { RouterPage } from "../utils/RouterPage";
import { MerchItem } from "@shared/types/merchItem";
//import { MerchItem } from "@shared/types/merchItem";
// Adjusted to relative import

@customElement("webshop-root")
export class Root extends LitElement {
    [x: string]: any;
    public static styles = css`
        .service {
            background-color: rgb(54, 62, 152);
            color: white;
            text-align: center;
        }
        .headerImage {
            background-color: rgb(54, 62, 152);
        }
        .imageBackground {
            background-size: cover;
            display: block;
            margin-left: auto;
            margin-right: auto;
            width:100%;
           
            
        }

        .footer-section {
            display: inline-block;
            margin: 70px;
        }
        .footer {
        }
        .order-item img {
            width: 250px;
            height: 250px;
            object-fit: cover; /* This keeps the aspect ratio and fills the frame */
            border-radius:15px;
        }

        .order-item {
            display: inline-block;
            /* Afgeronde hoeken voor de order-item */
            /* Ruimte tussen de order-items */

            background-repeat: no-repeat;
            background-size: cover; /* Gebruik 'contain' als je wilt dat de hele afbeelding zichtbaar is */
            background-position: center center;
        }
        .item-container {
            display: block; /* Verander dit in 'block' als '.order-item' de container is voor individuele items */
            text-align: center; /* Dit zal de 'Shop Now' knop centreren */
            background-color: white;
            border: 8px solid black;
            border-radius: 20px;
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
            background-color:rgb(54, 62, 152) ;
            color:rgb(236,174,31);
            font-size: 1.5em;
            margin-top: 20px;
            border: none;
            cursor: pointer;
            text-transform: uppercase;
            border-radius: 15px;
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
            height: 100px;
            cursor: pointer;
        }

        .shoppingCart {
            height: 50px;
            width: auto;
            float: right;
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
            background-color: white; /* Blauwe achtergrondkleur */
            overflow: hidden; /* Om ervoor te zorgen dat de inhoud niet uitsteekt */
            border-radius: 8px;
            margin-right: 40px;
            padding: 4px 10px;
        }
        .navbar a {
            float: left; /* Laat de links naast elkaar uitlijnen */
            display: flex; /* Maakt de links een blok element */
            color: black; /* Tekstkleur wit */
            text-align: center; /* Centreer de tekst */
            padding: 14px 20px; /* Ruimte binnen de links */
            text-decoration: none; /* Geen onderstreping onder de links */
            justify-content: space-between;
        }
        .items-container {
            background-color: rgb(54, 62, 152);

            .items-container {
                background-color: rgb(54, 62, 152);
            }
        }
        .navbar-links {
            display: flex;
            gap: 14px;
            margin: 0;
        }

        ul .navbar-links a {
            color: #fff;
            text-decoration: none;
        }

        .nav-shop {
            margin: 20px;
            flex-grow: 1;
        }

        .search-bar {
            width: 60vw;
            margin-bottom: 30px;
            align-items: center;
            height: 36px;
            padding: 0px;
            border-color: #373e98;
            border-width: 2px;
            border-radius: 15px;
            color: #000000;
            text-indent: 5px;
            font-size: larger;
        }
        footer {
            color: #ecae20;
            bottom: 0;
            background-color: #373e98;
            min-height: fit-content;
            height: auto;
        }

        .footer-content {
            color: #ecae20;
            display: flex;
            justify-content: left;
            margin-left: 1px;
            flex-direction: row;
            min-height: fit-content;
        }

        .footer-column {
            margin-top: 14px;
            padding: 0px 10px;
            border-right: 2px solid #ffffff;
            border-radius: 1px;
            min-width: 0;
            flex-grow: 1;
        }

        .footer-column ul {
            list-style-type: none;
            padding: 0;
        }

        .footer-column ul li {
            margin-bottom: 5px;
        }

        .footer-column h3 {
            text-transform: uppercase;
            color: #ecae20;
            font-family: Inter;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            line-height: 150%;
            /* 36px */
        }

        .footer-column:last-child {
            border: none;
        }

        .footer-column:first-child {
            padding-left: 0;
        }

        .footer-link {
            color: #ecae20;
            font-family: Inter;
            font-size: 13px;
            font-style: normal;
            font-weight: 500;
            line-height: 150%;
            /* 36px */
            text-transform: capitalize;
        }

        /* Responsive styles*/

        /* Styles for screens between 576px and 767.98px (e.g., tablets in portrait mode) */
        @media (min-width: 576px) {
            .footer-column {
                border-width: 2px;
                padding: 0px 10px;
            }

            .logo {
                max-width: 15vw;
            }
        }
    `;
  
@state()
private _merchItems: MerchItem[] = [
   
];
    @state()
    private _currentPage: RouterPage = RouterPage.ProductCataloguePage;

    @state()
    private _isLoggedIn: boolean = false;

    @state()
    private _orderItems: OrderItem[] = [
     
        {
            id: 4,
            name: "Helldiverss",
            description: "",
            price: 21,
            imageURLs: [""],
            categoryId: 0,
        },
        {
            id: 17,
            name: "Lost in Dissonance",
            description: "",
            price: 70,
            imageURLs: [""],
            categoryId: 0,
        },
        {
            id: 19,
            name: "Bomb squad",
            description: "",
            price: 78,
            imageURLs: [""],
            categoryId: 0,
        },
        {
            id: 15,
            name: "Tanner de Virus Scanner",
            description: "",
            price: 65,
            imageURLs: [""],
            categoryId: 0,
        },
    ];

    @state()
    public _cartItemsCount: number = 0;

    @state()
    public _currentProductId: number = 3;

    
    @state()
    private _isAdmin: boolean = false;

    @state()
    private _selectedImageIds: number[] = [];

    @state()
    private isModalOpen: boolean = false;


    public setCurrentProductId(id: number): void {
        this._currentProductId = id;
    }

    private _userService: UserService = new UserService();
    private _tokenService: TokenService = new TokenService();
  

    public async connectedCallback(): Promise<void> {
        super.connectedCallback();
        await this.fetchProducts();
        this.loadCartFromSession();
        await this.getWelcome();
        this._getUserLoggedInStatus();
    }

    /**
     * Check if the current token is valid and update the cart item total
     */
    private async getWelcome(): Promise<void> {
        const result: UserHelloResponse | undefined = await this._userService.getWelcome();

        if (result) {
            this._isLoggedIn = true;
            // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
            this._isAdmin = result.authorizationLevel === "admin";
        }
    }

        /**
     * Load cart items from session storage
     */
        private loadCartFromSession(): void {
            const cart: string | null = sessionStorage.getItem("cart");
            if (cart) {
                this._cartItemsCount = JSON.parse(cart).length;
            } else {
                this._cartItemsCount = 0;
            }
        }

         /**
     * Save cart items to session storage
     */
    private saveCartToSession(cart: OrderItem[]): void {
        sessionStorage.setItem("cart", JSON.stringify(cart));
        this._cartItemsCount = cart.length;
    }

    /**
     * Handler for the cart button
     */
    private clickCartButton(): void {
        const cart: string | null = sessionStorage.getItem("cart");
        const cartItems:any = cart ? JSON.parse(cart) : [];

        alert(
            `You have the following products in your cart:\r\n- ${
                cartItems.map((item: OrderItem) => item.name).join("\r\n- ") || "None"
            }`
        );
    }

    /**
     * Handler for the logout button
     */
    private async clickLogoutButton(): Promise<void> {
        await this._userService.logout();

        this._tokenService.removeToken();
        sessionStorage.removeItem("cart"); 

        this._isLoggedIn = false;
        this._cartItemsCount = 0;
    }

    private openImageSelectionModal(): void {
        this.isModalOpen = true;
    }

    private closeImageSelectionModal(): void {
        this.isModalOpen = false;
    }
    private handleSaveSelection(event: CustomEvent): void {
        this._selectedImageIds = event.detail;
        localStorage.setItem("selectedImageIds", JSON.stringify(this._selectedImageIds));
        this.closeImageSelectionModal();
        window.location.reload();
    }

    /**
     * Handler for the "Add to cart"-button
     *
     * @param orderItem Order item to add to the cart
     */
    private addItemToCart(orderItem: OrderItem): void {
        const cart: string | null = sessionStorage.getItem("cart");
        const cartItems: any = cart ? JSON.parse(cart) : [];
        cartItems.push(orderItem);
        this.saveCartToSession(cartItems);
    }

    /**
     * Renders the components
     */
  
    private renderContent(): TemplateResult {
        switch (this._currentPage) {
            case RouterPage.Login: return this.renderLogin();
            case RouterPage.Register: return this.renderRegister();
            case RouterPage.ProductPage: return this.renderProductPage();
            case RouterPage.ProductCataloguePage: return this.renderProductCataloguePage();
            case RouterPage.CartPage: return this.renderCartPage();
            case RouterPage.AdminPage: return this.renderAdminPage();
            default: return this.renderHome();
        }
    }

    private renderProductPage(): TemplateResult {
        return html`<product-page
            .currentProductId="${this._currentProductId}"
            .switchPage="${this.switchPage.bind(this)}"
        ></product-page>`;
    }

    private renderProductCataloguePage(): TemplateResult {
        return html`<product-catalogue-page
            .switchPage="${this.switchPage.bind(this)}"
            .setCurrentProductId="${this.setCurrentProductId.bind(this)}"
        ></product-catalogue-page>`;
    }
    public switchPage(route: RouterPage): void {
        this._currentPage = route;
        console.log(route);
    }
    private renderAdminPage(): TemplateResult {
        return html`<admin-page .switchPage="${this.switchPage.bind(this)}"></admin-page>`;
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
    
    private async fetchProducts(): Promise<void> {
        try {
            const response = await fetch('http://localhost:3001/products');
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            const data: OrderItem[] = await response.json();
            console.log('Fetched products:', data); // Log the fetched data
            
        
            const merchandise = data.filter(item => item.categoryName === "Merchandise");
            const games = data.filter(item => item.categoryName === "Games");
            
            const topgames = games.sort((a, b) => parseFloat(b.price) - parseFloat(a.price)).slice(0, 4);
    
            const topMerchandise = merchandise.sort((a, b) => parseFloat(b.price) - parseFloat(a.price)).slice(0, 4);

            this._merchItems = topMerchandise;
            this._orderItems = topgames;
            this.requestUpdate();
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    
    }

    /**
     * Renders the home page, which contains a list of all order items.
     */
    private renderHome(): TemplateResult {
    const orderItems: TemplateResult[] = this._orderItems.map((e) => this.renderOrderItem(e));
    const _m: TemplateResult[] = this._merchItems.map((e) => this.renderOrderItem(e));
// console.log("edsvcvdx");
//     console.log('Order items:', this._orderItems); // Log the order items
//     console.log('Merchandise items:', this._merchItems);
        if (orderItems.length === 0) {
        }
        const merchItems: TemplateResult[] = this._merchItems.map((e) => this.renderOrderItem(e));
    
                


//         const data: any = this._productService.getProduct(this.currentProductId);
// console.log(data);
        return html`
            <header>
                <div class="wrapper">
                    <nav class="navbar">
                        <div class="navbar-logo" @click=${(): void => {
                            this._currentPage = RouterPage.Home;
                        }}>
                            <a href="#">
                                <img src="/assets/img/logo.png" alt="Logo" class="logo">
                            </a>
                        </div>
                        <div class="navigation">
                            <form class="nav-search" @click=${(): void => {
                                this._currentPage = RouterPage.Home;
                            }}>
                                <input type="text" placeholder="Search for products.." class="search-bar">
                            </form>
                            <ul class="navbar-links">
                                <a href="#" @click=${(): void => {
                                    this.switchPage(RouterPage.ProductPage);
                                }}>Products</a>
                                <a href="#" @click=${(): void => {
                                    this.switchPage(RouterPage.ProductCataloguePage);
                                }}>Catalogue</a>
                                <a href="#" @click=${(): void => {
                                    this.switchPage(RouterPage.CartPage);
                                }}>Shopping Cart</a>
                                ${this._isLoggedIn ? nothing : html`<a href="#" @click=${(): void => this.switchPage(RouterPage.Login)}>Login</a>`}
                                ${this._isLoggedIn ? nothing : html`<a href="#" @click=${(): void => this.switchPage(RouterPage.Register)}>Sign Up</a>`}
                                ${this._isLoggedIn ? html`<a href="#" @click=${async (): Promise<void> => await this.clickLogoutButton()}>Log out</a>` : nothing}
                                ${this._isLoggedIn && this._isAdmin ? html`<a href="#" @click=${(): void => this.switchPage(RouterPage.AdminPage)}>Admin</a>` : nothing}
                                <a href="#" @click=${(): void => this.switchPage(RouterPage.CartPage)}></a>
                                <img src="/assets/img/shoppingcartlogo.png" alt="Logo" class="shoppingCart">
                            </ul>
                        </div>
                    </nav>
                </div>
                <!-- <div class="items-container"> -->
                <div class="item-container">
                    <h1> Top Selling Games</h1> 
                    <div class="order-items">${orderItems}</div>
                    <button
                        class="shop-button"
                        @click=${(): void => {
                            this.switchPage(RouterPage.ProductCataloguePage);
                        }}
                    >
                       view all</button></div>
                    
                    <div class="item-container">
                    <h1> Top Selling Merchandise</h1> 
                    <div class="order-items">${merchItems}</div>
                    <button
                        class="shop-button"
                        @click=${(): void => {
                            this.switchPage(RouterPage.ProductCataloguePage);
                        }}
                    >
                       view all</button></div>
            </div>
x            </header>
        `;
    }
    
    private renderHome(): TemplateResult {
        // Load selected images from local storage
        const storedImageIds: string | null = localStorage.getItem("selectedImageIds");
        if (storedImageIds) {
            this._selectedImageIds = JSON.parse(storedImageIds);
        }
    
        const selectedOrderItems: OrderItem[] = this._orderItems.filter(item => this._selectedImageIds.includes(item.id));
        const orderItems: TemplateResult[] = selectedOrderItems.map((e) => this.renderOrderItem(e));
    
        const selectedMerchItems: MerchItem[] = this._merchItems.filter(item => this._selectedImageIds.includes(item.id));
        const merchItems: TemplateResult[] = selectedMerchItems.map((e) => this.renderOrderItem(e));
    
        return html`
            <div>
                <header>
                    ${this._isLoggedIn ? nothing : html``}
                    <div class="headerImage">
                        <img class="imageBackground" src="https://lucastars.hbo-ict.cloud/media/028a6097ac954df188cea4cd66bbde3f/00000006000000000000000000000000.png"/>
                    </div>
                    <div class="item-container">
                        <h1>Top Selling Games</h1>
                        <div class="order-items">${orderItems}</div>
                        <button class="shop-button" @click=${(): void => this.switchPage(RouterPage.ProductCataloguePage)}>
                            View all
                        </button>
                    </div>
                    <div class="item-container">
                        <h1>Top Selling Merchandise</h1>
                        <div class="order-items">${merchItems}</div>
                        <button class="shop-button" @click=${(): void => this.switchPage(RouterPage.ProductCataloguePage)}>
                            View all
                        </button>
                    </div>
                    ${this._isAdmin ? html`
                        <button @click="${this.openImageSelectionModal}">Select Images for Home Page</button>
                    ` : nothing}
                </header>
            </div>
        `;
    }
    
    private renderOrderItem(orderItem: OrderItem): TemplateResult {
        const imgSrc: string = `/public/assets/productPhotos/${orderItem.id}.png`;
    
        return html`
            <div @click="${(): void => { this.handleProductClick(orderItem.id); }}" class="order-item">
                <div class="item-image"><img src="${imgSrc}" alt="${orderItem.name}" /></div>
                <div class="item-details">
                    <h2>${orderItem.name}</h2>
                    <p>${orderItem.description}</p>
                    <p class="price">€${orderItem.price}</p>
                    ${this._isLoggedIn ? html`<button @click=${(): void => this.addItemToCart(orderItem)}>Toevoegen aan winkelmandje</button>` : nothing}
                </div>
            </div>
        `;
    }
    

    private handleProductClick(id: number): void {
        this._currentProductId = id;
        this.switchPage(RouterPage.ProductPage);
    }

    /**
     * Renders a single order item
     *
     * @param orderItem Order item to render
     */

        return html`
            <div
                @click="${(): void => {
                    this.handleProductClick(orderItem.id);
                }}"
                class="order-item"
            >
                <div class="item-image"><img src="${imgSrc}" alt="${orderItem.name}" /></div>
                <div class="item-details">
                    <h2>${orderItem.name}</h2>
                    
                    <p class="price">€${orderItem.price}</p>
                    ${this._isLoggedIn
                        ? html`<button
                             @click=${(): void => this.addItemToCart(orderItem)}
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
