import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { RouterPage } from "../utils/RouterPage";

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
            position: relative; /* Position relative for dropdown button positioning */
            padding: 10px;
            color: #333;
            cursor: pointer;
            transition: color 0.3s ease;
        }

        .category-item.all {
            color: #3f51b5; /* Style All as active */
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
        `;
    }
}
