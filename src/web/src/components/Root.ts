/* eslint-disable @typescript-eslint/require-await */
import { LitElement, TemplateResult, css, html, nothing } from "lit";
import { customElement, state } from "lit/decorators.js";
import { UserService } from "../services/UserService";
import { OrderItem } from "@shared/types/OrderItem";
import { TokenService } from "../services/TokenService";
import { UserHelloResponse } from "@shared/responses/UserHelloResponse";
import { ProductService } from "../services/ProductService";
import "./Profile/Page";
import "./Product/Page";
import "./Login/Page";
import "./Register/Page";
import "./ProductCatalogue/Page";
import "./Cart/Page";
import "./Admin/Page";
import "./RootModal";
import { RouterPage } from "../utils/RouterPage";
import { MerchItem } from "@shared/types/merchItem";
@customElement("webshop-root")
export class Root extends LitElement {
    public static styles = css`
        :host {
            font-family: "Poppins", sans-serif;
        }
        .order-item .product-name-overlay {
    color: white;
    font-size: 1.2em;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px;
    border-radius: 10px;
}


        .service {
            background-color: rgb(54, 62, 152);
            color: white;
            text-align: center;
        }
        .profile-image {
            width: 40px;
            height: 40px;
        }
        .profile-image:hover {
            transform: scale(1.1); /* Scale effect on hover */
        }

        .shopping-cart-image {
            width: 40px;
            height: 40px;
        }
        .shopping-cart-image:hover {
            transform: scale(1.1); /* Scale effect on hover */
        }

        .headerImage {
            background-color: white;
            display: flex;
            justify-content: center;
            padding: 20px 0;
        }
        .selectbtn {
            display: flex;
            justify-content: center;
            padding: 20px 0;
        }
        .imageBackground {
            width: 70%;
            height: auto;
            overflow: auto;
            justify-content: center;
            align-items: center;
            margin: 0 auto;
        }

        button {
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 10px 20px;
            background-color: #373e98;
            color: #ffffff;
            font-family: "Poppins", sans-serif;
            font-size: 14px;
            font-weight: 700;
            border-radius: 30px;
            border: none;
            cursor: pointer;
            text-decoration: none;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
            margin-top: 20px;
            transition: background-color 0.3s, transform 0.3s;
        }
        button:hover {
            background-color: #4a4fbf;
        }
        .footer-section {
            display: inline-block;
            margin: 70px;
        }
        .order-items {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
            max-width: 100%;
        }

        .order-item {
            padding: 15px;
            text-align: center;
            max-width: 90%;
            height: auto;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            cursor: pointer;
            /* background-color:#dddff3; */
            border-radius: 25px;
        }

        .order-item img {
            object-fit: cover;
            max-width: 70%;
            height: 310px;
            margin-bottom: 5px;
            border-radius: 25px;
        }

        .item-details h2,
        .item-details p {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .item-container {
            display: block;
            text-align: center;
            background-color: white;
            border-radius: 20px;
            padding: 70px;
            margin: 0 auto;
            /* background-image: url("/public/assets/img/homepageAchtergrond.png"); */
            background-repeat: no-repeat;
            background-size: cover;
            background-position: center center;
        }
        .shop-button {
            display: inline-block; /* Dit zorgt ervoor dat de knop zijn width behoudt en gecentreerd kan worden met 'text-align' */
            padding: 15px 30px;
            background-color: rgb(54, 62, 152);
            color: rgb(236, 174, 31);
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
        .shop-button {
            display: inline-block;
            padding: 15px 30px;
            background-color: rgb(54, 62, 152);
            color: rgb(236, 174, 31);
            font-size: 1.5em;
            margin-top: 20px;
            border: none;
            cursor: pointer;
            text-transform: uppercase;
            border-radius: 15px;
        }
        /* .nameDisplay{
        background-color: #373e98;
            color: #ffffff;
        } */

        .button-container {
            display: flex;
            justify-content: center;
            margin: 20px 0;
        }

        .search input[type="text"] {
            margin-right: 20px;
            padding: 15px;
            width: 280px;
        }

        header {
            background-color: #fbfbfa;
            padding: 10px;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 20px;
            width: 95%;
        }

        .home-section p {
            font-weight: bold;
            letter-spacing: 1px;
        }

        main {
            padding: 10px;
        }

        .copyright {
            background-color: #ecae20;
            padding: 10px;
            text-align: center;
        }

        .items-container {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 20px;
            margin: 20px 0;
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
            height: 40px;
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
            background-color: white;
            overflow: hidden;
            border-radius: 8px;
            margin-right: 40px;
            padding: 4px 10px;
            width: 100%;
        }
        .navbar a {
            float: left;
            display: flex;
            color: black;
            text-align: center;
            padding: 10px 10px;
            text-decoration: none;
            justify-content: space-between;
        }
        .items-container {
            background-color: rgb(54, 62, 152);
        }

        .items-container {
            background-color: rgb(54, 62, 152);
        }

        .navbar-links {
            display: flex;
            gap: 2px;
            margin: 0;
            padding: 0px;
            font-size: medium;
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
            width: 70vw;
            margin-bottom: 30px;
            align-items: center;
            height: 36px;
            padding: 0px;
            border-width: 2px;
            border-radius: 15px;
            color: #000000;
            background-color: lightgrey;
            text-indent: 40px; /* Zorg ervoor dat de tekst voorbij het zoeklogo begint */
            font-size: larger;
            margin-right: 20px;
            background-image: url("/public/assets/img/search-logo.png");
            background-repeat: no-repeat;
            background-position: 15px center; /* Plaats het zoeklogo in het midden links */
            background-size: 30px; /* Pas de grootte van het zoeklogo aan */

            /* Gebruik dezelfde border als in Figma */
            border-color: white; /* Pas dit aan naar de border kleur van Figma */
        }

        .footer-column h3 {
            text-transform: uppercase;
            color: #ecae20;
            font-family: "Poppins", sans-serif;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            line-height: 150%;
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
            font-family: "Poppins", sans-serif;
            font-size: 16px;
            font-style: normal;
            font-weight: 700;
            line-height: 150%;
        }

        .footer-column:last-child {
            border: none;
        }

        .footer-column:first-child {
            padding-left: 0;
        }

        .footer-link {
            color: #ecae20;
            font-family: "Poppins", sans-serif;
            font-size: 13px;
            font-style: normal;
            font-weight: 500;
            line-height: 150%;

            text-transform: capitalize;
        }
        .nav-search {
            display: flex;
            align-items: center; /* Vertically align items in the center */
        }

        .navbar-logo {
            margin-right: auto; /* Push the search bar and icons to the right */
        }

        .wrapper {
            display: flex;
            justify-content: space-between; /* Horizontally align items with space in between */
            align-items: center; /* Vertically align items in the center */
        }

        .breadcrumb {
            display: flex;
            align-items: center;
            padding: 10px 20px;
            border-radius: 8px;
        }

        .breadcrumb a {
            text-decoration: none;
            color: black; /* Tekstkleur aanpassen */
            margin-right: 5px;
        }

        .breadcrumb a:hover {
            text-decoration: underline;
        }

        /* Huidige pagina stijl */
        .breadcrumb .current-page {
            font-weight: bold;
        }

        /* Actieve pagina stijl */
        .breadcrumb .active-page {
            color: #ecae20; /* Kleur aanpassen voor de actieve pagina */
            font-weight: bold;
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
        .wrapper2 {
            position: relative;
            height: 60vh;
            width: 95vw;
            overflow: hidden;
            justify-content: center;
            margin-left: 20px;
        }

        .slideshow {
            position: absolute;
            top: 0;
            width: 90%;
            height: 100%;
            transform: translateX(-50%);
        }
        .slide-title {
            position: relative;
            color: white;
            font-size: 2rem;
            font-weight: bold;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
            z-index: 10;
            text-align: center;
            width: 30%;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            visibility: visible;
            background-color: rgba(0, 0, 0, 0.4);
            border-radius: 21px;
        }
        .slideshow--hero {
            z-index: 3;
            left: 50%;
            top: 0px;
            width: 69%;
            height: 100%;
            transform: translateY(-50%) skewY(-10deg);
            transform-origin: center;
            overflow: hidden;
            box-shadow: 0 0 1rem rgba(0, 0, 0, 0.25);
        }

        .slideshow--hero .slides {
            position: absolute;
            left: 0;
            top: -10%;
            width: 100vw;
            height: 100vh;
            animation: 11s slideshow-hero-mobile -3s infinite;
        }

        .slideshow--hero .slide1 {
            background-image: url(/assets/productPhotos/20.png);
            animation: 20s slides-set-1 -0.1s infinite;
        }
        .slideshow--hero .slide2 {
            background-image: url(/assets/productPhotos/4.png);
            animation: 20s slides-set-2 -0.1s infinite;
        }
        .slideshow--hero .slide3 {
            background-image: url(/assets/productPhotos/15.png);
            animation: 20s slides-set-3 -0.1s infinite;
        }

        @media (min-width: 600px) {
            .slideshow--hero {
                left: 50%;
                top: 0;
                width: 67%;
                height: 100%;
                transform: translateX(-50%) skewX(-10deg);
            }

            .slideshow--hero .slides {
                top: 0;
                left: -25%;
                height: 100%;
                animation: 11s slideshow-hero -3s infinite;
            }
        }

        .slideshow--contrast {
            z-index: 1;
            width: 100%;
            height: 50%;
            transform: none;
        }

        .slideshow--contrast .slide {
            filter: blur(3px);
        }

        .slideshow--contrast--before {
            left: 0;
        }

        .slideshow--contrast--before .slides {
            width: 100vw;
        }

        .slideshow--contrast--after {
            z-index: 2;
            left: auto;
            right: 0;
        }

        .slideshow--contrast--after .slides {
            width: 100vw;
            left: auto;
            right: 0;
        }

        .slideshow--contrast .slides {
            animation: 14s slideshow-contrast -5s infinite;
        }

        .slideshow--contrast .slide1 {
            background-image: linear-gradient(
                    to bottom,
                    rgba(200, 200, 75, 0.25) 0,
                    rgba(200, 75, 75, 0.5) 100%
                ),
                url(/assets/productPhotos/20.png);
            animation: 20s slides-set-1 -0.2s infinite;
        }
        .slideshow--contrast .slide2 {
            background-image: linear-gradient(
                    to bottom,
                    rgba(200, 200, 75, 0.25) 0,
                    rgba(200, 75, 75, 0.5) 100%
                ),
                url(/assets/productPhotos/4.png);
            animation: 20s slides-set-2 -0.2s infinite;
        }
        .slideshow--contrast .slide3 {
            background-image: linear-gradient(
                    to bottom,
                    rgba(200, 200, 75, 0.25) 0,
                    rgba(200, 75, 75, 0.5) 100%
                ),
                url(/assets/productPhotos/15.png);
            animation: 20s slides-set-3 -0.2s infinite;
        }

        .slideshow--contrast--after {
            top: auto;
            bottom: 0;
        }

        .slideshow--contrast--after .slides {
            animation: 13s slideshow-contrast -13s infinite;
        }
        .slideshow--contrast--after .slide {
            background-position: right;
        }
        .slideshow--contrast--after .slide1 {
            animation: 20s slides-set-1 infinite;
        }
        .slideshow--contrast--after .slide2 {
            animation: 20s slides-set-2 infinite;
        }
        .slideshow--contrast--after .slide3 {
            animation: 20s slides-set-3 infinite;
        }

        @media (min-width: 600px) {
            .slideshow--contrast {
                width: 50%;
                height: 100%;
            }

            .slideshow--contrast--after {
                top: 0;
                bottom: auto;
            }

            .slideshow--contrast--after .slides {
                width: 50vw;
            }
        }

        .slides,
        .slide {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-position: center;
            background-size: cover;
            background-repeat: no-repeat;
        }

        @keyframes slideshow-hero-mobile {
            0% {
                transform: scale(1) skewY(10deg);
            }
            50% {
                transform: scale(1.05) skewY(10deg);
            }
            100% {
                transform: scale(1) skewY(10deg);
            }
        }

        @keyframes slideshow-hero {
            0% {
                transform: scale(1) skewX(10deg);
            }
            50% {
                transform: scale(1.05) skewX(10deg);
            }
            100% {
                transform: scale(1) skewX(10deg);
            }
        }

        @keyframes slideshow-contrast {
            0% {
                transform: scale(1.05);
            }
            50% {
                transform: scale(1);
            }
            100% {
                transform: scale(1.05);
            }
        }

        @keyframes slides-set-1 {
            0% {
                opacity: 1;
                transform: scale(1);
            }
            31% {
                opacity: 1;
                transform: scale(1);
            }
            34% {
                opacity: 0;
                transform: scale(1.05);
            }
            97% {
                opacity: 0;
                transform: scale(1.05);
            }
            100% {
                opacity: 1;
                transform: scale(1);
            }
        }

        @keyframes slides-set-2 {
            0% {
                opacity: 0;
                transform: scale(1.05);
            }
            31% {
                opacity: 0;
                transform: scale(1.05);
            }
            34% {
                opacity: 1;
                transform: scale(1);
            }
            64% {
                opacity: 1;
                transform: scale(1);
            }
            67% {
                opacity: 0;
                transform: scale(1.05);
            }
            100% {
                opacity: 0;
                transform: scale(1.05);
            }
        }

        @keyframes slides-set-3 {
            0% {
                opacity: 0;
                transform: scale(1.05);
            }
            64% {
                opacity: 0;
                transform: scale(1.05);
            }
            67% {
                opacity: 1;
                transform: scale(1);
            }
            97% {
                opacity: 1;
                transform: scale(1);
            }
            100% {
                opacity: 0;
                transform: scale(1.05);
            }
        }
    `;
    [x: string]: any;
    @state()
    private _orderItems: OrderItem[] = [];

    @state()
    private _merchItems: MerchItem[] = [];

    @state()
    private _isAdmin: boolean = false;
    @state()
    private _filteredOrderItems: OrderItem[] = [];

    @state()
    private _displayName: UserService | undefined;

    @state()
    private isModalOpen: boolean = false;

    @state()
    private _currentPage: RouterPage = RouterPage.ProductCataloguePage;

    @state()
    private _isLoggedIn: boolean = false;

    @state()
    private activePage: RouterPage = RouterPage.Home; // Standaard startpagina is Home
    @state()
    public _cartItemsCount: number = 0;

    @state()
    public _currentProductId: number = 3;

    @state()
    private _selectedImageIds: number[] = [];

    @state()
    public name: string = "";

    public setCurrentProductId(id: number): void {
        this._currentProductId = id;
    }
    private _productService: ProductService = new ProductService();
    private _userService: UserService = new UserService();
    private _tokenService: TokenService = new TokenService();

    private generateRandomColor(): string {
        const letters:any = "0123456789ABCDEF";
        let color:string = "#";
        for (let i:number = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }
    
    private getImageUrl(item: OrderItem): string {
        if (item.external_product_image_url) {
            return item.external_product_image_url;
        } else if (item.imagePath) {
            return `../../public/${item.imagePath}`;
        } else {
            return "";
        }
    }

    public async connectedCallback(): Promise<void> {
        super.connectedCallback();
        this.loadCartFromSession();
        await this.getWelcome();
        await this.loadProducts();
        await this.loadSelectedImages();
        await this.nameDisplay();
        // this._getUserLoggedInStatus();
    }

    private async loadProducts(): Promise<void> {
        try {
            const allItems: OrderItem[] | undefined = await this._productService.getAll();
            if (allItems) {
                this._orderItems = allItems.filter((item) => item.categoryId === 1);
                this._filteredOrderItems = this._orderItems;
                this._merchItems = allItems.filter((item) => item.categoryId === 2);
            }
        } catch (error) {
            console.error("Error loading products:", error);
        }
    }
    private handleSearchInput(event: Event): void {
        const searchTerm: string = (event.target as HTMLInputElement).value.toLowerCase();
        this._filteredOrderItems = this._orderItems.filter((item) =>
            item.name.toLowerCase().includes(searchTerm)
        );

        // Check for an exact match and navigate to the product page if found
        const exactMatch: any = this._orderItems.find((item) => item.name.toLowerCase() === searchTerm);
        if (exactMatch) {
            this._currentProductId = exactMatch.id;
            this.switchPage(RouterPage.ProductPage);
        }
    }
    private async nameDisplay(): Promise<void> {
        try {
            this.isLoading = true;

            const data: any = await this._userService.getUserData();

            this.name = data[0].name.split(" ")[0];

            this.isLoading = false;
        } catch (error) {
            this.isLoading = false;
        }
    }

    private async getWelcome(): Promise<void> {
        const result: UserHelloResponse | undefined = await this._userService.getWelcome();

        if (result) {
            this._isLoggedIn = true;
            // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
            this._isAdmin = result.authorizationLevel === "admin";
        }
    }

    private loadCartFromSession(): void {
        const cart: string | null = sessionStorage.getItem("cart");
        if (cart) {
            this._cartItemsCount = JSON.parse(cart).length;
        } else {
            this._cartItemsCount = 0;
        }
    }

    private saveCartToSession(cart: OrderItem[]): void {
        sessionStorage.setItem("cart", JSON.stringify(cart));
        this._cartItemsCount = cart.length;
    }

    private clickCartButton(): void {
        const cart: string | null = sessionStorage.getItem("cart");
        const cartItems: any = cart ? JSON.parse(cart) : [];

        alert(
            `You have the following products in your cart:\r\n- ${
                cartItems.map((item: OrderItem) => item.name).join("\r\n- ") || "None"
            }`
        );
    }

    private async clickLogoutButton(): Promise<void> {
        await this._userService.logout();

        this._tokenService.removeToken();
        sessionStorage.removeItem("cart");

        this._isLoggedIn = false;
        this._cartItemsCount = 0;
        window.location.reload();
    }

    private openImageSelectionModal(): void {
        this.isModalOpen = true;
    }

    private closeImageSelectionModal(): void {
        this.isModalOpen = false;
    }

    private async saveSelectedImagesToServer(selectedImageIds: number[]): Promise<void> {
        try {
            await this._productService.saveSelectedImages(selectedImageIds);
        } catch (error) {
            console.error("Error saving selected images to server:", error);
        }
    }

    private async loadSelectedImages(): Promise<void> {
        try {
            const selectedImages: number[] | undefined = await this._productService.getSelectedImages();
            if (selectedImages) {
                this._selectedImageIds = selectedImages;
                this.requestUpdate();
            }
        } catch (error) {
            console.error("Error fetching selected images from server:", error);
        }
    }

    private async handleSaveSelection(event: CustomEvent): Promise<void> {
        this._selectedImageIds = event.detail;
        await this.saveSelectedImagesToServer(this._selectedImageIds);
        this.closeImageSelectionModal();
        this.requestUpdate();
    }

    private addItemToCart(orderItem: OrderItem): void {
        const cart: string | null = sessionStorage.getItem("cart");
        const cartItems: any = cart ? JSON.parse(cart) : [];
        cartItems.push(orderItem);
        this.saveCartToSession(cartItems);
    }

    private renderContent(): TemplateResult {
        switch (this.activePage) {
            case RouterPage.Login:
                return this.renderLogin();
            case RouterPage.Register:
                return this.renderRegister();
            case RouterPage.ProductPage:
                return this.renderProductPage();
            case RouterPage.ProductCataloguePage:
                return this.renderProductCataloguePage();
            case RouterPage.CartPage:
                return this.renderCartPage();
            case RouterPage.AdminPage:
                return this.renderAdminPage();
            case RouterPage.ProfilePage:
                return this.renderProfilePage();
            default:
                return this.renderHome();
        }
    }

    private renderProductPage(): TemplateResult {
        return html`<product-page
            .currentProductId="${this._currentProductId}"
            .switchPage="${this.switchPage.bind(this)}"
        ></product-page>`;
    }

    private setCategory(category: 1 | 2): void {
        this.selectedCategory = category;
    }

    private renderProductCataloguePage(): TemplateResult {
        return html`<product-catalogue-page
            .switchPage="${this.switchPage.bind(this)}"
            .selectedCategory="${this.selectedCategory}"
            .setCurrentProductId="${this.setCurrentProductId.bind(this)}"
        ></product-catalogue-page>`;
    }

    public switchPage(route: RouterPage): void {
        this._currentPage = route;
        this.activePage = route;
        console.log(route);
    }

    private renderAdminPage(): TemplateResult {
        return html`<admin-page .switchPage="${this.switchPage.bind(this)}"></admin-page>`;
    }
    private renderProfilePage(): TemplateResult {
        return html`<profile-page .switchPage="${this.switchPage.bind(this)}"></profile-page>`;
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
    /**
     * Renders the home page, which contains a list of all order items.
     */
    protected renderBreadcrumb(): TemplateResult {
        const breadcrumbPages: { page: RouterPage; label: string }[] = [
            { page: RouterPage.Home, label: "Home" },
            { page: RouterPage.ProductPage, label: "Product" },
            { page: RouterPage.ProductCataloguePage, label: "Catalogue" },
            { page: RouterPage.CartPage, label: "Shopping Cart" },
            { page: RouterPage.Login, label: "Login" },
            { page: RouterPage.Register, label: "Register" },
        ];

        // Zoek de index van de actieve pagina in de lijst
        const activePageIndex: number = breadcrumbPages.findIndex((page) => page.page === this.activePage);

        // Filter de pagina's die voor de actieve pagina komen en alleen de huidige pagina toevoegen
        const breadcrumbItems: TemplateResult[] = breadcrumbPages
            .slice(0, activePageIndex + 1)
            .map(({ page, label }, index) => {
                // Voeg een separator toe tussen de items, behalve voor het laatste item
                const separator: any = index > 0 ? html` <span class="separator">></span> ` : nothing;
                // Maak de link
                return html`${separator}<a href="#" @click=${(): void => this.switchPage(page)}>${label}</a>`;
            });

        return html` <nav class="breadcrumb">${breadcrumbItems}</nav> `;
    }

    protected render(): TemplateResult {
        return html`
            <header>
                <div class="wrapper">
                    <nav class="navbar">
                        <div class="navbar-logo">
                            <a
                                href="#"
                                @click=${(e: Event): void => {
                                    e.stopPropagation();
                                    this.switchPage(RouterPage.Home);
                                }}
                            >
                                <img src="/assets/img/logo.png" alt="Logo" class="logo" />
                            </a>
                        </div>
                        <!-- <div class="breadcrumb">
                            ${this.isLoading
                            ? html`<span class="loading">Loading...</span>`
                            : this.renderBreadcrumb()}
                        </div> -->
                        <div class="navigation">
                            <form class="nav-search" @submit=${(e: Event): void => e.preventDefault()}>
                                <input
                                    type="text"
                                    placeholder="Search for products.."
                                    class="search-bar"
                                    @input=${this.handleSearchInput}
                                />
                                <div class="icons">
                                    <a
                                        href="#"
                                        @click=${(e: Event): void => {
                                            e.stopPropagation();
                                            this.switchPage(RouterPage.CartPage);
                                        }}
                                        ><img
                                            src="/assets/img/shoppingcartlogo.png"
                                            alt="Cart"
                                            class="shopping-cart-image"
                                    /></a>
                                    ${this._isLoggedIn
                                        ? html` <a
                                                  href="#"
                                                  @click=${(e: Event): void => {
                                                      e.stopPropagation();
                                                      this.switchPage(RouterPage.ProfilePage);
                                                  }}
                                              >
                                                  <img
                                                      src="/assets/img/profile-logo.png"
                                                      alt="Profile"
                                                      class="profile-image"
                                                  />
                                              </a>

                                              .`
                                        : nothing}
                                    <h3 class="nameDisplay">${this.name}</h3>
                                </div>
                            </form>

                            <ul class="navbar-links">
                                <a
                                    href="#"
                                    @click=${(): void => {
                                        this.switchPage(RouterPage.ProductCataloguePage);
                                    }}
                                    >Catalogue</a
                                >

                                ${this._isLoggedIn
                                    ? nothing
                                    : html`<a href="#" @click=${(): void => this.switchPage(RouterPage.Login)}
                                          >Login</a
                                      >`}
                                ${this._isLoggedIn
                                    ? nothing
                                    : html`<a
                                          href="#"
                                          @click=${(): void => this.switchPage(RouterPage.Register)}
                                          >Sign Up</a
                                      >`}${this._isLoggedIn && this._isAdmin
                                    ? html`<a
                                          href="#"
                                          @click=${(): void => this.switchPage(RouterPage.AdminPage)}
                                          >Admin</a
                                      >`
                                    : nothing}
                                ${this._isLoggedIn
                                    ? html`<a
                                          href="#"
                                          @click=${async (): Promise<void> => await this.clickLogoutButton()}
                                          >Log out</a
                                      >`
                                    : nothing}
                                
                            </ul>
                        </div>
                    </nav>
                </div>
            </header>
            <main>${this.renderContent()}</main>
            <footer class="service">
                <footer>
                    <div class="footer-content">
                        <div class="footer-column">
                            <h3>Customer Service</h3>
                            <ul>
                                <li><a href="#" class="footer-link">Membership</a></li>
                                <li><a href="#" class="footer-link">Returns</a></li>
                                <li><a href="#" class="footer-link">Payments</a></li>
                            </ul>
                        </div>
                        <div class="footer-column">
                            <h3>Shop</h3>
                            <ul>
                                <li><a href="#" class="footer-link">Games</a></li>
                                <li><a href="#" class="footer-link">Merchandise</a></li>
                                <li><a href="#" class="footer-link">Sales & deals</a></li>
                            </ul>
                        </div>
                        <div class="footer-column">
                            <h3>Privacy</h3>
                            <ul>
                                <li><a href="#" class="footer-link">Privacy Policy</a></li>
                                <li><a href="#" class="footer-link">Terms & Conditions</a></li>
                            </ul>
                        </div>
                    </div>
                </footer>
                <div class="copyright">Copyright &copy; Luca Stars 2024</div>
            </footer>
            ${this.isModalOpen
                ? html`
                      <root-modal
                          .open="${this.isModalOpen}"
                          .items="${[...this._orderItems, ...this._merchItems]}"
                          .selectedItems="${this._selectedImageIds}"
                          @save-selection="${this.handleSaveSelection}"
                          @modal-closed="${this.closeImageSelectionModal}"
                      ></root-modal>
                  `
                : nothing}
        `;
    }

    // Event handler for category selection
    private async handleCategoryClick(categoryId: number): Promise<void> {
        await this.loadOrderItems(categoryId);
        console.log(categoryId);
    }

    private handleViewAllClick(): void {
        this.switchPage(RouterPage.ProductCataloguePage);
        void this.handleCategoryClick(2);
    }

    private renderHome(): TemplateResult {
        const selectedOrderItems: OrderItem[] = this._orderItems
            .filter((item) => this._selectedImageIds.includes(item.id))
            .slice(0, 3); // Ensure only top 3 items are selected
        const orderItems: TemplateResult[] = selectedOrderItems.map((e) => this.renderOrderItem(e));

        const selectedMerchItems: OrderItem[] = this._merchItems
            .filter((item) => this._selectedImageIds.includes(item.id))
            .slice(0, 3); // Ensure only top 3 items are selected
        const merchItems: TemplateResult[] = selectedMerchItems.map((e) => this.renderOrderItem(e));

        return html`
            <div>
                ${this._isLoggedIn ? nothing : html``}
                <div class="wrapper2">
                    <div class="slideshows">
                        <div class="slideshow slideshow--hero">
                            <div class="slides">
                                <div class="slide slide1">
                                    <div class="slide-title">Elden Ring</div>
                                </div>
                                <div class="slide slide2">
                                    <div class="slide-title">Helldivers</div>
                                </div>
                                <div class="slide slide3">
                                    <div class="slide-title">Tanner The Virus Scanner</div>
                                </div>
                            </div>
                        </div>
                        <div class="slideshow slideshow--contrast slideshow--contrast--before">
                            <div class="slides">
                                <div class="slide slide1"></div>
                                <div class="slide slide2"></div>
                                <div class="slide slide3"></div>
                            </div>
                        </div>
                        <div class="slideshow slideshow--contrast slideshow--contrast--after">
                            <div class="slides">
                                <div class="slide slide1"></div>
                                <div class="slide slide2"></div>
                                <div class="slide slide3"></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="item-container">
                    <h1>Top Selling Games</h1>
                    <div class="order-items">${orderItems}</div>
                    <button
                        @click=${(): void => {
                            this.setCategory(1);
                            console.log(this.selectedCategory);
                            this.switchPage(RouterPage.ProductCataloguePage);
                        }}
                    >
                        View all
                    </button>
                </div>
                <div class="item-container">
                    <h1>Top Selling Merchandise</h1>
                    <div class="order-items">${merchItems}</div>
                    <button
                        @click=${(): void => {
                            this.setCategory(2);
                            console.log(this.selectedCategory);
                            this.switchPage(RouterPage.ProductCataloguePage);
                        }}
                    >
                        View all
                    </button>
                </div>
                ${this._isAdmin
                    ? html`
                          <div class="selectbtn">
                              <button @click="${this.openImageSelectionModal}">
                                  change the products for Home Page
                              </button>
                          </div>
                      `
                    : nothing}
            </div>
        `;
    }

    private renderOrderItem(orderItem: OrderItem): TemplateResult {
        const imageUrl: string = this.getImageUrl(orderItem);
        const randomColor: string = this.generateRandomColor();
    
        return html`
            <div
                @click="${(): void => {
                    this.handleProductClick(orderItem.id);
                }}"
                class="order-item"
                style="background-color: ${imageUrl ? "transparent" : randomColor};"
            >
                ${imageUrl
                    ? html`<div class="item-image"><img src="${imageUrl}" alt="${orderItem.name}" /></div>`
                    : html`<div class="product-name-overlay">${orderItem.name}</div>`}
                <div class="item-details">
                    <h2>${orderItem.name}</h2>
                    <p>€${orderItem.price}</p>
                    ${this._isLoggedIn
                        ? html`<button @click=${(): void => this.addItemToCart(orderItem)}>
                              Add to Cart
                          </button>`
                        : nothing}
                </div>
            </div>
        `;
    }
    

    private handleProductClick(id: number): void {
        this._currentProductId = id;
        this.switchPage(RouterPage.ProductPage);
    }
}
