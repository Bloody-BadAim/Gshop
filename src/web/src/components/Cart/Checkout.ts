import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, query, property } from "lit/decorators.js";
import "./OrderConfirmation";

interface ShippingInformation {
    country: string;
    fullName: string;
    email: string;
    address: string;
    zipCode: string;
    city: string;
}

interface BillingInformation {
  address: string;
  zipCode: string;
  city: string;
}

@customElement("checkout-page")
export class CheckoutPage extends LitElement {
  @query("#credit-payment-option") private creditPaymentOption!: HTMLElement;
  @query("#paypal-payment-option") private paypalPaymentOption!: HTMLElement;
  @query("#paypal-selected") private paypalSelectedButton!: HTMLElement;
  @query("#credit-selected2") private creditSelectedButton!: HTMLElement;
  @query("#same-as-shipping") private sameAsShippingCheckbox!: HTMLInputElement;
  @query(".billing-section") private billingSection!: HTMLElement;
  @query("#credit-selected") private creditSelectedButtonMain!: HTMLElement;
  @query("#paypal-selected") private paypalSelectedButtonMain!: HTMLElement;

  @property({ type: String })
  private errorMessage: string = "";

  private selectedPaymentMethod: string = "Credit Card";

  public firstUpdated(): void {
    this.creditSelectedButton.addEventListener("click", this.showCreditPaymentOption);
    this.paypalSelectedButton.addEventListener("click", this.showPaypalPaymentOption);
    this.sameAsShippingCheckbox.addEventListener("change", this.toggleBillingSection);

    this.paypalPaymentOption.style.display = "none";
  }

  private showCreditPaymentOption = (): void => {
    this.selectedPaymentMethod = "Credit Card";
    this.paypalPaymentOption.style.display = "none";
    this.creditPaymentOption.style.display = "block";
  };

  private showPaypalPaymentOption = (): void => {
    this.selectedPaymentMethod = "Paypal";
    this.creditPaymentOption.style.display = "none";
    this.paypalPaymentOption.style.display = "block";
  };

  private toggleBillingSection = (): void => {
    if (this.sameAsShippingCheckbox.checked) {
      this.billingSection.style.display = "none";
    } else {
      this.billingSection.style.display = "block";
    }
  };

  private handlePlaceOrder(event: Event): void {
    event.preventDefault();

    if (!this.validateRequiredFields()) {
      this.errorMessage = "Please fill in all required fields to continue your checkout.";
      return;
    }

    this.errorMessage = "";
    this.storeShippingAndBillingInformation();
    const orderConfirmationPage: HTMLElement = document.createElement("order-confirmation-page");
    this.replaceWith(orderConfirmationPage);
  }

  private validateRequiredFields(): boolean {
    const country: string = (this.shadowRoot?.querySelector("#country") as HTMLSelectElement).value;
    const fullName: string = (this.shadowRoot?.querySelector("#full-name") as HTMLInputElement).value;
    const email: string = (this.shadowRoot?.querySelector("#email") as HTMLInputElement).value;
    const address: string = (this.shadowRoot?.querySelector("#address") as HTMLInputElement).value;
    const zipCode: string = (this.shadowRoot?.querySelector("#zip-code") as HTMLInputElement).value;
    const city: string = (this.shadowRoot?.querySelector("#city") as HTMLInputElement).value;

    return country !== "" && fullName !== "" && email !== "" && address !== "" && zipCode !== "" && city !== "";
  }

  private storeShippingAndBillingInformation(): void {
    const country: string = (this.shadowRoot?.querySelector("#country") as HTMLInputElement).value;
    const fullName: string = (this.shadowRoot?.querySelector("#full-name") as HTMLInputElement).value;
    const email: string = (this.shadowRoot?.querySelector("#email") as HTMLInputElement).value;
    const address: string = (this.shadowRoot?.querySelector("#address") as HTMLInputElement).value;
    const zipCode: string = (this.shadowRoot?.querySelector("#zip-code") as HTMLInputElement).value;
    const city: string = (this.shadowRoot?.querySelector("#city") as HTMLInputElement).value;

    const shippingInformation: ShippingInformation = {
      country,
      fullName,
      email,
      address,
      zipCode,
      city,
    };

    localStorage.setItem("shippingInformation", JSON.stringify(shippingInformation));

    if (!this.sameAsShippingCheckbox.checked) {
      const billingAddress: string = (this.shadowRoot?.querySelector("#billing-address") as HTMLInputElement).value;
      const billingZipCode: string = (this.shadowRoot?.querySelector("#billing-zip-code") as HTMLInputElement).value;
      const billingCity: string = (this.shadowRoot?.querySelector("#billing-city") as HTMLInputElement).value;

      const billingInformation: BillingInformation = { address: billingAddress, zipCode: billingZipCode, city: billingCity };
      localStorage.setItem("billingInformation", JSON.stringify(billingInformation));
    } else {
      localStorage.setItem("billingInformation", "same-as-shipping");
    }

    localStorage.setItem("paymentMethod", this.selectedPaymentMethod);
  }

  public static styles = css`
    a {
        color: inherit;
        text-decoration: none;
    }

    .navlinks {
        color: #666666;
        cursor: pointer;
    }

    .navlinks ion-icon {
        font-size: large;
        margin-left: 1px;
        vertical-align: middle;
    }

    #navlink {
        color: #9e9e9e;
    }
    .container {
      max-width: 1440px;
      min-height: 100vh;
      margin: auto;
      display: flex;
      flex-direction: column;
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
    .heading ion-icon {
      font-size: 40px;
      color: #ffc633;
    }
    .main-content {
      display: flex;
      padding: 20px 60px;
      gap: 20px;
    }
    .check-out,
    .payment-section {
      padding: 20px;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      background-color: #ffffff;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      flex: 1;
      margin-bottom: 20px;
    }
    .form-group {
      margin-bottom: 15px;
    }
    .form-group label {
      display: block;
      margin-bottom: 5px;
      font-weight: bold;
    }
    .form-group input {
      width: 100%;
      padding: 10px;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      box-sizing: border-box;
    }
    .Billing {
      display: flex;
      justify-content: space-between;
    }
    .form-group2 {
      width: 48%;
    }
    .form-group2 input {
      width: 100%;
      padding: 8px;
      border: 1px solid #e0e0e0;
      border-radius: 5px;
      box-sizing: border-box;
    }
    .form-group2 label {
      display: flex;
      margin-bottom: 5px;
      font-weight: bold;
    }
    .payment-method {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }
    .method {
      flex: 1;
      padding: 10px;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      cursor: pointer;
    }
    .method.selected {
      background-color: #373e98;
      color: #ffc633;
    }
    .input-flex {
      display: flex;
      gap: 10px;
    }
    .input-flex input {
      flex: 1;
    }
    .btn-place-order {
      width: 100%;
      padding: 15px;
      background-color: #373e98;
      color: #ffc633;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
      font-weight:600;
    }
    .form-group select {
      width: 100%;
      padding: 10px;
      border: 1px solid #e0e0e0;
      border-radius: 4px;
      box-sizing: border-box;
    }
    #paypal-payment-option {
      max-height: 350px;
    }
    #credit-payment-option {
      max-height: 550px;
    }
    .error-message {
      color: red;
      font-weight: bold;
      margin-top: 10px;
    }
    @media only screen and (max-width: 768px) {
      .main-content {
        flex-direction: column;
      }
      .form-group input {
        padding: 10px;
      }
      .method {
        flex-direction: column;
      }
      #paypal-payment-option {
        max-height: 400px;
      }
    }
  `;

protected render(): TemplateResult {
  return html`
  <div class="navlinks">
    <a href="./" id="navlink">Home</a> <ion-icon name="chevron-forward-outline"></ion-icon> 
    <a href="./" id="navlink">Cart</a> <ion-icon name="chevron-forward-outline"></ion-icon> 
    Checkout
  </div>
    <main class="container" id="main-container">
      <h1 class="heading">
        <ion-icon name="cart-outline"></ion-icon>
        Checkout
      </h1>
      <div class="main-content">
        <section class="check-out">
          <h2 class="section-heading">Shipping Information</h2>
          <form>
            <div class="form-group">
              <label for="country">Country</label>
              <select id="country" name="country" required>
                <option value="">Select Country</option>
                <option value="AU">Australia</option>
                <option value="NL">Netherlands</option>
                <option value="UK">United Kingdom</option>
                <option value="USA">United States</option>
              </select>
            </div>
            <div class="form-group">
              <label for="full-name">Full Name</label>
              <input type="text" id="full-name" name="full-name" required />
            </div>
            <div class="form-group">
              <label for="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div class="form-group">
              <label for="address">Address</label>
              <input type="text" id="address" name="address" required />
            </div>
            <div class="form-group">
              <label for="zip-code">Zip Code</label>
              <input type="text" id="zip-code" name="zip-code" required />
            </div>
            <div class="form-group">
              <label for="city">City</label>
              <input type="text" id="city" name="city" required />
            </div>
            <div class="">
              <input type="checkbox" id="same-as-shipping" name="same-as-shipping" />
              <label for="same-as-shipping">Billing information same as shipping information</label>
            </div>
<!--------Billing section-------->
            <section class="billing-section">
              <h2 class="section-heading">Billing Information</h2>
              <div class="Billing">
                <div class="form-group2">
                  <label for="billing-address">Address</label>
                  <input type="text" id="billing-address" name="billing-address" required />
                </div>
                <div class="form-group2">
                  <label for="billing-zip-code">Zip Code</label>
                  <input type="text" id="billing-zip-code" name="billing-zip-code" required />
                </div>
              </div>
              <div class="form-group">
                <label for="billing-city">City</label>
                <input type="text" id="billing-city" name="billing-city" required />
              </div>
            </section>
          </form>
        </section>
<!-----------credit selected------------>
        <section class="payment-section" id="credit-payment-option">
          <h2 class="section-heading">Payment Information</h2>
          <div class="payment-method">
            <button class="method selected" id="credit-selected">
              <ion-icon name="card"></ion-icon>
              <span>Credit Card</span>
              <ion-icon class="checkmark fill" name="checkmark-circle"></ion-icon>
            </button>
            <button class="method" id="paypal-selected">
              <ion-icon name="logo-paypal"></ion-icon>
              <span>Paypal</span>
              <ion-icon name="ellipse-outline"></ion-icon>
            </button>
          </div>
          <form>
            <div class="form-group">
              <label for="cardholder-name">Cardholder Name</label>
              <input type="text" id="cardholder-name" name="cardholder-name" required />
            </div>
            <div class="form-group">
              <label for="card-number">Card Number</label>
              <input type="text" id="card-number" name="card-number" placeholder="1234 5678 9012 3456" required />
            </div>
            <div class="form-group">
              <label for="expire-date">Expiration Date</label>
              <div class="input-flex">
                <input type="text" name="expire-month" placeholder="MM" required />
                <input type="text" name="expire-year" placeholder="YY" required />
              </div>
            </div>
            <div class="form-group">
              <label for="ccv">CCV</label>
              <input type="text" id="ccv" name="ccv" placeholder="123" required />
            </div>
            <button class="btn-place-order" @click="${this.handlePlaceOrder}">Place Order</button>
            ${this.errorMessage ? html`<div class="error-message">${this.errorMessage}</div>` : ""}
          </form>
        </section>
<!-------------paypal selected---------->
        <section class="payment-section" id="paypal-payment-option">
          <h2 class="section-heading">Payment Information</h2>
          <div class="payment-method">
            <button class="method" id="credit-selected2">
              <ion-icon name="card"></ion-icon>
              <span>Credit Card</span>
              <ion-icon name="ellipse-outline"></ion-icon>
            </button>
            <button class="method selected">
              <ion-icon name="logo-paypal"></ion-icon>
              <span>Paypal</span>
              <ion-icon class="checkmark fill" name="checkmark-circle"></ion-icon>
            </button>
          </div>
          <form>
            <div class="form-group">
              <label for="paypal-email-or-number">Email or number</label>
              <input type="text" id="paypal-email-or-number" name="paypal-email-or-number" required />
            </div>
            <div class="form-group">
              <label for="paypal-password">Password</label>
              <input type="password" id="paypal-password" name="paypal-password" required />
            </div>
            <button class="btn-place-order" @click="${this.handlePlaceOrder}">Place Order</button>
            ${this.errorMessage ? html`<div class="error-message">${this.errorMessage}</div>` : ""}
          </form>
        </section>
      </div>
    </main>
  `;
}
}
