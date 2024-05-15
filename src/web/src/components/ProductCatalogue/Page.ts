import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RouterPage } from "../../utils/RouterPage";


type SwitchPageFunction = (route: RouterPage) => void;

@customElement("product-catalogue-page")
export class ProductCataloguePage extends LitElement {
    @property({ type: Function })
    public switchPage!: SwitchPageFunction;

    public static styles = css`
        .category-filter {
            text-align: left;
            margin-bottom: 20px;
            border-radius: 8px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
            max-width: 200px;
            border-radius: 15px;

            h3 {
                padding: 10px;
            }
        }

        .categories {
            list-style: none;
            padding: 0;
        }

        .category-item {
            position: relative;
            padding: 10px;
            color: #333;
            cursor: pointer;
            transition: color 0.3s ease;
        }

        .category-item.all {
            color: #3f51b5;
        }

        .category-item:hover {
            color: #3f51b5;
        }

        .dropdown-button {
            position: absolute;
            top: 50%;
            right: 0;
            transform: translateY(-50%);
            border: none;
            background: none;
            cursor: pointer;
            font-size: 14px;
            color: #333;
            padding: 0 5px;
            transition: color 0.3s ease;
        }

        .dropdown-button:hover {
            color: #3f51b5;
        }

        .wrapper {
            display: grid;
            grid-template-columns: 200px 200px 200px;
            margin-left: 240px;
            column-gap: 10px;
            row-gap: 1em;
        }

        .wrapper figure {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            margin: 0;
        }

        .wrapper figcaption {
            margin-top: 0.5em;
            font-size: 14px;
            color: #333;
        }

        .wrapper img {
            width: 200px;
            height: 200px;
            object-fit: cover;
        }

        .wrapper .price {
            align-self: flex-start;
            margin-top: 0.2em;
            font-size: 14px;
            color: #333;
        }
    `;

    protected render(): TemplateResult {
        return html`
            <div class="category-filter">
                <h3>Filters</h3>
                <ul class="categories">
                    <li class="category-item all">All <button class="dropdown-button">▼</button></li>
                    <li class="category-item">Games <button class="dropdown-button">▼</button></li>
                    <li class="category-item">Tops <button class="dropdown-button">▼</button></li>
                    <li class="category-item">Bottoms <button class="dropdown-button">▼</button></li>
                    <li class="category-item">Accessories <button class="dropdown-button">▼</button></li>
                </ul>
            </div>

            <div class="wrapper">
                <figure>
                    <img src="/assets/img/sweatshirt.png" alt="Photo 1" />
                    <figcaption>
                        <p>Sweatshirt</p>
                        <span class="price">$40.00</span>
                    </figcaption>
                </figure>
                <figure>
                    <img src="/assets/img/oversized_hoodie.png" alt="Photo 2" />
                    <figcaption>
                        <p>Oversized Hoodie</p>
                        <span class="price">$50.00</span>
                    </figcaption>
                </figure>
                <figure>
                    <img src="/assets/img/oversized_tshirt.png" alt="Photo 3" />
                    <figcaption>
                        <p>Oversized T-Shirt</p>
                        <span class="price">$30.00</span>
                    </figcaption>
                </figure>
                <figure>
                    <img src="/assets/img/pullover.png" alt="Photo 4" />
                    <figcaption>
                        <p>Pullover</p>
                        <span class="price">$45.00</span>
                    </figcaption>
                </figure>
                <figure>
                    <img src="/assets/img/tank.png" alt="Photo 5" />
                    <figcaption>
                        <p>Tank</p>
                        <span class="price">$20.00</span>
                    </figcaption>
                </figure>
                <figure>
                    <img src="/assets/img/tshirt.png" alt="Photo 6" />
                    <figcaption>
                        <p>T-Shirt</p>
                        <span class="price">$25.00</span>
                    </figcaption>
                </figure>
            </div>
        `;
    }
}
