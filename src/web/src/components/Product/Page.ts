import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("product-page")
export class ProductPage extends LitElement {
    @property({ type: Number })
    public price: number = 24.99;

    @property({ type: String })
    public title: string = "Behind Closed Doors";

    @property({ type: String })
    public description: string =
        "Step into the mystery of “Behind Closed Doors” as Jack, where the calm facade of Jack’s life is shattered by a strange tension brewing within his own home. As he awakens to find his wife, Emily, acting peculiarly, he senses something amiss. With unanswered questions lingering, Jack delves into a gripping search through their home, uncovering clues hidden within each room. But as the puzzle pieces fall into place, he inches closer to a shocking revelation behind a secretive door. Will you dare to confront the truth, even if it means unraveling everything you thought you knew?";

    public static styles = css`
        /* Styles for your product page */
        :host {
            display: block;
            max-width: 1200px;
            margin: auto;
            font-family: Arial, sans-serif;
            color: #333;
        }
        .breadcrumb {
            display: flex;
            align-items: center;
            padding: 1rem 0;
        }
        .breadcrumb a {
            color: #007bff;
            text-decoration: none;
            margin: 0 0.5rem;
        }
        .breadcrumb .icon {
            height: 12px;
            width: 12px;
        }
        :host {
            display: block;
            max-width: 1200px;
            margin: auto;
            font-family: Arial, sans-serif;
            color: #333;
        }
        .breadcrumb {
            display: flex;
            align-items: center;
            padding: 1rem 0;
        }
        .breadcrumb a {
            color: #007bff;
            text-decoration: none;
            margin: 0 0.5rem;
        }
        .breadcrumb .icon {
            height: 12px;
            width: 12px;
        }
        .product-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            display: flex;
            gap: 20px;
            padding: 20px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }
        .image-gallery {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }
        .image-gallery img {
            width: 100px;
            height: 100px;
            object-fit: cover;
            cursor: pointer;
            border: 1px solid #ddd;
        }
        .main-image {
            flex: 1;
            max-width: 400px;
        }
        .main-image img {
            width: 100%;
            border-radius: 5px;
        }
        .details-container {
            flex: 2;
            display: flex;
            flex-direction: column;
        }
        .details-container h1 {
            font-size: 24px;
            margin-bottom: 10px;
        }
        .details-container p {
            font-size: 16px;
            margin-bottom: 20px;
        }
        .price {
            font-size: 24px;
            color: #373e98;
            margin-bottom: 20px;
        }

        .quantity-container {
            display: flex;
            align-items: center;
            background-color: #f5f5f5;
            border-radius: 25px;
            padding: 10px 20px;
        }

        .quantity-container button {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
        }

        .quantity-container input {
            width: 40px;
            text-align: center;
            margin: 0 10px;
            border: none;
            background: none;
            font-size: 18px;
        }

        .breadcrumb {
            padding-top: 1rem;
            padding-bottom: 1rem;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }

        .main-image {
            flex: 1;
            max-width: 400px;
        }
        .main-image img {
            width: 100%;
            border-radius: 5px;
        }
        .details-container {
            flex: 2;
            display: flex;
            flex-direction: column;
        }
        .details-container h1 {
            font-size: 24px;
            margin-bottom: 10px;
        }
        .details-container p {
            font-size: 16px;
            margin-bottom: 20px;
        }
        .price {
            font-size: 24px;
            color: #373e98;
            margin-bottom: 20px;
        }

        .quantity-container {
            display: flex;
            align-items: center;
            background-color: #f5f5f5;
            border-radius: 25px;
            padding: 10px 20px;
        }

        .quantity-container button {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
        }

        .quantity-container input {
            width: 40px;
            text-align: center;
            margin: 0 10px;
            border: none;
            background: none;
            font-size: 18px;
        }

        .button {
            padding: 10px 50px;
            background-color: #373e98;
            color: #ffc633;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            font-size: 11px;
            font-weight: bold;
        }

        #order-container {
            display: flex;
            align-items: center;
        }
    `;

    protected render(): TemplateResult {
        return html`
            <div>
                <div class="breadcrumb">
                    <a href="#">Home</a>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="icon"
                    >
                        <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                    <a href="#">Merchandise</a>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke-width="1.5"
                        stroke="currentColor"
                        class="icon"
                    >
                        <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                    </svg>
                    <a href="#">Accessories</a>
                </div>
                <div class="product-container">
                    <div class="image-gallery">
                        <img src="screenshot1.png" alt="Screenshot 1" />
                        <img src="screenshot2.png" alt="Screenshot 2" />
                        <img src="screenshot3.png" alt="Screenshot 3" />
                    </div>
                    <div class="main-image">
                        <img
                            src="https://s3-alpha-sig.figma.com/img/3462/b081/832bc12d713337479c3311cdeb43bbb9?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=XJ0dnydh~oQjoXngrumTB5ouDl9~CQC9P7ZVoNE3FN33cy-NLeL5cP625dzf0sUTKOBmew36wwhbMNC3-CxksV9ZFKM9glfyITEHF4OIabPQhNBA~lG9~kFHhV1zfieArsl0m8I2YgiPDwFH7evwwLlUnbxjJ2jIUwxq-U78Dmju~O8fZGvRTVB722QzUUuSgZbzr7oojJnDDTfi54L6cKLZ4VCmjwLLko9YhKtGoCfZY4A1Mht0FwEmlb5v0a5lwY44VRrdPwxotlzA8pwyu324Q5Q9ytyuVIx0XHMNEe4T~PYPKFTulhsxG4yPSuDc320E7~-H6IK3PPmxqfHrYw__"
                            alt="Main Image"
                        />
                    </div>
                    <div class="details-container">
                        <h1>${this.title}</h1>
                        <div class="price">€${this.price.toFixed(2)}</div>
                        <p>${this.description}</p>
                        <div id="order-container">
                            <div class="quantity-container">
                                <button @click="${this.decreaseQuantity}">-</button>
                                <input type="number" value="1" min="1" />
                                <button @click="${this.increaseQuantity}">+</button>
                            </div>
                            <button class="button">Add to Cart</button>
                        </div>
                    </div>
                </div>
                <div>
                    <div class="breadcrumb">
                        <a href="#">Home</a>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="icon"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="m8.25 4.5 7.5 7.5-7.5 7.5"
                            />
                        </svg>
                        <a href="#">Merchandise</a>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke-width="1.5"
                            stroke="currentColor"
                            class="icon"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                d="m8.25 4.5 7.5 7.5-7.5 7.5"
                            />
                        </svg>
                        <a href="#">Accessories</a>
                    </div>
                    <div class="product-container">
                        <div class="main-image">
                            <img
                                src="https://s3-alpha-sig.figma.com/img/3462/b081/832bc12d713337479c3311cdeb43bbb9?Expires=1716768000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=XJ0dnydh~oQjoXngrumTB5ouDl9~CQC9P7ZVoNE3FN33cy-NLeL5cP625dzf0sUTKOBmew36wwhbMNC3-CxksV9ZFKM9glfyITEHF4OIabPQhNBA~lG9~kFHhV1zfieArsl0m8I2YgiPDwFH7evwwLlUnbxjJ2jIUwxq-U78Dmju~O8fZGvRTVB722QzUUuSgZbzr7oojJnDDTfi54L6cKLZ4VCmjwLLko9YhKtGoCfZY4A1Mht0FwEmlb5v0a5lwY44VRrdPwxotlzA8pwyu324Q5Q9ytyuVIx0XHMNEe4T~PYPKFTulhsxG4yPSuDc320E7~-H6IK3PPmxqfHrYw__"
                                alt="Main Image"
                            />
                        </div>
                        <div class="details-container">
                            <h1>${this.title}</h1>
                            <div class="price">€${this.price.toFixed(2)}</div>
                            <p>${this.description}</p>
                            <div id="order-container">
                                <div class="quantity-container">
                                    <button @click="${this.decreaseQuantity}">-</button>
                                    <input type="number" value="1" min="1" />
                                    <button @click="${this.increaseQuantity}">+</button>
                                </div>
                                <button class="button">Add to Cart</button>
                            </div>
                        </div>
                    </div>
                    <h2>Product Details</h2>
                    <p>${this.description}</p>
                </div>
            </div>
        `;
    }

    private decreaseQuantity(): void {
        const input: HTMLInputElement | null = this.shadowRoot?.querySelector("input[type='number']");
        if (input && input.valueAsNumber > 1) {
            input.valueAsNumber -= 1;
        }
    }

    private increaseQuantity(): void {
        const input: HTMLInputElement | null = this.shadowRoot?.querySelector("input[type='number']");
        if (input) {
            input.valueAsNumber += 1;
        }
    }
}
