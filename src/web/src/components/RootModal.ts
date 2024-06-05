import { LitElement, html, css, TemplateResult } from "lit";
import { OrderItem } from "@shared/types/OrderItem";
import { customElement, property } from "lit/decorators.js";

@customElement("root-modal")
export class ImageSelectionModal extends LitElement {
    @property({ type: Boolean }) public open = false;
    @property({ type: Array }) public items: OrderItem[] = [];
    @property({ type: Array }) public selectedItems: number[] = [];

    public static styles = css`
            :host {
            display: block;
        }
        .modal {
            display: flex;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            overflow: auto;
            background-color: rgba(0, 0, 0, 0.7);
            justify-content: center;
            align-items: center;
        }
        .modal-content {
            background-color: #fefefe;
            padding: 20px;
            border: 1px solid #888;
            border-radius: 10px;
            width: 80%;
            max-width: 600px;
            position: relative;
        }
        .close {
            color: #aaa;
            position: absolute;
            top: 10px;
            right: 10px;
            font-size: 28px;
            font-weight: bold;
            cursor: pointer;
        }
        .close:hover,
        .close:focus {
            color: black;
            text-decoration: none;
        }
        .image-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
            gap: 10px;
            margin-top: 20px;
        }
        .image-card {
            text-align: center;
        }
        .image-card img {
            width: 100%;
            height: auto;
            cursor: pointer;
            border: 2px solid transparent;
            transition: border 0.3s;
        }
        .image-card img.selected {
            border: 2px solid #373E98;
        }
    `;

    private toggleSelection(item: OrderItem): void {
        if (this.selectedItems.includes(item.id)) {
            this.selectedItems = this.selectedItems.filter(id => id !== item.id);
        } else {
            this.selectedItems = [...this.selectedItems, item.id];
        }
    }

    private saveSelection(): void {
        const event: CustomEvent<number[]> = new CustomEvent("save-selection", { detail: this.selectedItems });
        this.dispatchEvent(event);
        this.closeModal();
    }

    private closeModal(): void {
        const event: CustomEvent<unknown> = new CustomEvent("modal-closed");
        this.dispatchEvent(event);
    }

    public render(): TemplateResult {
        return html`
            <div class="modal ${this.open ? "open" : ""}">
                <div class="modal-content">
                    <h3>Select Images</h3>
                    <div class="image-grid">
                        ${this.items.map(item => html`
                            <div class="image-card">
                                <img src="/assets/productPhotos/${item.id}.png" alt="${item.name}" />
                                <input type="checkbox" .checked=${this.selectedItems.includes(item.id)} @change=${():void => this.toggleSelection(item)} />
                            </div>
                        `)}
                    </div>
                    <button @click=${this.saveSelection}>Save</button>
                    <button @click=${this.closeModal}>Cancel</button>
                </div>
            </div>
        `;
    }
}
