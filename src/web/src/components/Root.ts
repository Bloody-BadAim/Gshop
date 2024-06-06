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
  private _merchItems: MerchItem[] = [];
  
  @state()
  private _orderItems: OrderItem[] = [];

  @state()
  private _currentPage: RouterPage = RouterPage.ProductCataloguePage;

  @state()
  private _isLoggedIn: boolean = false;

  @state()
  private _cartItemsCount: number = 0;

  @state()
  private _currentProductId: number = 3;

  @state()
  private _isAdmin: boolean = false;

  @state()
  private _selectedImageIds: number[] = [];

  @state()
  private isModalOpen: boolean = false;

  private _userService: UserService = new UserService();
  private _tokenService: TokenService = new TokenService();

  public async connectedCallback(): Promise<void> {
      super.connectedCallback();
      await this.fetchProducts();
      this.loadCartFromSession();
      await this.getWelcome();
      this._getUserLoggedInStatus();
  }

  private async getWelcome(): Promise<void> {
      const result: UserHelloResponse | undefined = await this._userService.getWelcome();

      if (result) {
          this._isLoggedIn = true;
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

  private addItemToCart(orderItem: OrderItem): void {
      const cart: string | null = sessionStorage.getItem("cart");
      const cartItems: any = cart ? JSON.parse(cart) : [];
      cartItems.push(orderItem);
      this.saveCartToSession(cartItems);
  }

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
          console.log('Fetched products:', data);
          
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

  private renderHome(): TemplateResult {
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

  private _getUserLoggedInStatus(): void {
      // Dummy method to avoid the TypeError
      console.log("Getting user logged in status");
  }

  private renderLoginInNav(): TemplateResult {
      if (this._isLoggedIn) {
          return html``;
      }

      return html`<div
          @click=${(): void => {
              this.switchPage(RouterPage.Login);
          }}
      >
          <button>Login</button>
      </div>`;
  }

  private renderRegisterInNav(): TemplateResult {
      if (this._isLoggedIn) {
          return html``;
      }

      return html` <div
          @click=${(): void => {
              this.switchPage(RouterPage.Register);
          }}
      >
          <button>Register</button>
      </div>`;
  }

  private renderCartInNav(): TemplateResult {
      if (!this._isLoggedIn) {
          return html``;
      }

      return html`<div @click=${this.clickCartButton}>
          <button>Cart (${this._cartItemsCount} items)</button>
      </div>`;
  }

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

  private renderEmail(): TemplateResult {
      return html`<div>
          <label for="email">Email</label>
          <input
              type="text"
              name="email"
              placeholder="test@test.nl"
              value=${this._email}
              @change=${this.onChangeEmail}
          />
      </div>`;
  }

  private renderPassword(): TemplateResult {
      return html`<div>
          <label for="password">Password</label>
          <input type="password" value=${this._password} @change=${this.onChangePassword} />
      </div>`;
  }

  private onChangeEmail(event: InputEvent): void {
      this._email = (event.target as HTMLInputElement).value;
  }

  private onChangePassword(event: InputEvent): void {
      this._password = (event.target as HTMLInputElement).value;
  }

  private onChangeName(event: InputEvent): void {
      this._name = (event.target as HTMLInputElement).value;
  }
}