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
            align-items: center;
            justify-content: center;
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
        .selectbtn {
            display: flex;
            justify-content: center;
            padding: 20px 0;
        }
        .modal-content {
            background-color: #fefefe;
            padding: 20px;
            border: 1px solid #888;
            border-radius: 10px;
            width: 80%;
            max-width: 800px;
            max-height: 90vh;
            overflow-y: auto;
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
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 20px;
            justify-content: center;
        }
        .image-card {
            text-align: center;
            width: 100px;
            overflow: hidden;
        }
        .image-card img {
            width: 95%;
            height: 70px;
            cursor: pointer;
            border: 2px solid transparent;
            transition: border 0.3s;
            object-fit: cover;
        }
        .image-card img.selected {
            border: 2px solid #373E98;
        }
        .image-card div {
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            width: 100%;
        }
        .section-title {
            margin-top: 20px;
            font-size: 1.2em;
            font-weight: bold;
            color: #373E98;
            text-align: center;
            width: 100%;
        }
        .selected-items {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-top: 20px;
        }
        .selected-item {
            border: 2px solid #373E98;
            padding: 5px;
            border-radius: 5px;
            text-align: center;
        }
        .selected-item img {
            width: 50px;
            height: auto;
        }
        .selected-item button {
            display: block;
            margin-top: 5px;
            background: #bf4a4a;
            color: white;
            border: none;
            border-radius: 3px;
            cursor: pointer;
        }
        .selected-item button:hover {
            background: #a43a3a;
        }
        button {
            position: relative;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 10px 20px;
            background-color: #373e98;
            color: #ffffff;
            font-family: "Arial", sans-serif;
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
        .product-name-overlay {
    color: white;
    font-size: 1.2em;
    text-align: center;
    background-color: rgba(0, 0, 0, 0.5);
    padding: 10px;
    border-radius: 10px;
}

    `;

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


    private toggleSelection(item: OrderItem): void {
        const categoryItems: OrderItem[] = this.items.filter(
            (i) => i.categoryId === item.categoryId && this.selectedItems.includes(i.id)
        );

        if (this.selectedItems.includes(item.id)) {
            this.selectedItems = this.selectedItems.filter((id) => id !== item.id);
        } else if (categoryItems.length < 3) {
            this.selectedItems = [...this.selectedItems, item.id];
        } else {
            alert("You can only select up to 3 items from each category.");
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
        const games: OrderItem[] = this.items.filter((item) => item.categoryId === 1);
        const merch: OrderItem[] = this.items.filter((item) => item.categoryId === 2);
    
        const selectedItems: OrderItem[] = this.items.filter((item) => this.selectedItems.includes(item.id));
    
        return html`
            <div class="modal ${this.open ? "open" : ""}">
                <div class="modal-content">
                    <span class="close" @click=${this.closeModal}>&times;</span>
                    <h3>Select Products</h3>
                    <div class="section-title">Games</div>
                    <div class="image-grid">
                        ${games.map((item) => {
                            const imageUrl:any = this.getImageUrl(item);
                            const randomColor:any = this.generateRandomColor();
    
                            return html`
                                <div class="image-card" style="background-color: ${imageUrl ? "transparent" : randomColor};">
                                    ${imageUrl
                                        ? html`
                                              <img
                                                  src="${imageUrl}"
                                                  alt="${item.name}"
                                                  class="${this.selectedItems.includes(item.id) ? "selected" : ""}"
                                                  @click=${(): void => this.toggleSelection(item)}
                                              />
                                          `
                                        : html`<div class="product-name-overlay" @click=${(): void => this.toggleSelection(item)}>${item.name}</div>`}
                                    <div>${item.name}</div>
                                    <input
                                        type="checkbox"
                                        .checked=${this.selectedItems.includes(item.id)}
                                        @change=${(): void => this.toggleSelection(item)}
                                    />
                                </div>
                            `;
                        })}
                    </div>
                    <div class="section-title">Merchandise</div>
                    <div class="image-grid">
                        ${merch.map((item) => {
                            const imageUrl:any = this.getImageUrl(item);
                            const randomColor:any = this.generateRandomColor();
    
                            return html`
                                <div class="image-card" style="background-color: ${imageUrl ? "transparent" : randomColor};">
                                    ${imageUrl
                                        ? html`
                                              <img
                                                  src="${imageUrl}"
                                                  alt="${item.name}"
                                                  class="${this.selectedItems.includes(item.id) ? "selected" : ""}"
                                                  @click=${(): void => this.toggleSelection(item)}
                                              />
                                          `
                                        : html`<div class="product-name-overlay" @click=${(): void => this.toggleSelection(item)}>${item.name}</div>`}
                                    <div>${item.name}</div>
                                    <input
                                        type="checkbox"
                                        .checked=${this.selectedItems.includes(item.id)}
                                        @change=${(): void => this.toggleSelection(item)}
                                    />
                                </div>
                            `;
                        })}
                    </div>
                    <div class="section-title">Selected Items</div>
                    <div class="selected-items">
                        ${selectedItems.map(
                            (item) => html`
                                <div class="selected-item">
                                    <img
                                        src="${item.categoryId === 2 ? `/${item.imagePath}` : item.external_product_image_url}"
                                        alt="${item.name}"
                                    />
                                    <div>${item.name}</div>
                                    <button @click=${(): void => this.toggleSelection(item)}>Remove</button>
                                </div>
                            `
                        )}
                    </div>
                    <div class="selectbtn">
                        <button @click=${this.saveSelection}>Save</button>
                        <button @click=${this.closeModal}>Cancel</button>
                    </div>
                </div>
            </div>
        `;
    }
    
}
