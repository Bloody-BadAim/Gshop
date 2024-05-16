// import { LitElement, html, css, nothing, TemplateResult } from "lit";
// import { customElement, property } from "lit/decorators.js";
// import { MerchItem } from "@shared/types/merchItem";

// @customElement("merch-item-component")
// export class OrderItemComponent extends LitElement {
//   @property({ type: Boolean })

 

//   @property({ type: Boolean })
//   public isLoggedIn!: boolean;

//   public static styles = css`
//     .item-image img {
//       width: 150px;
//       height: 150px;
//       object-fit: cover;
//     }
//     .item-details {
//       padding: 10px;
//     }
//     .price {
//       color: green;
//     }
//   `;
    
//     public _merchItemService: any;
//     public MerchItem: MerchItem[] = [];
//     public merchItem: any;
    

//   public async addItemToCart(): Promise<void> {
//     // Emit custom event or directly invoke add to cart functionality
//     this.dispatchEvent(new CustomEvent("add-to-cart", { detail: { itemId: this.merchItem.id } }));

//   } 
//    private async getMerchItems(): Promise<void> {
//     const result: MerchItem[] | undefined = await this._merchItemService.getAll();

//     if (!result) {
//         return;
//     }

//     this.MerchItem = result;
// }
//  /**
//      * Renders a single order item
//      *
//      * @param merchItem Order item to render
//      */
//   public render(): TemplateResult {
//     const imageUrl: string = this.merchItem.imageURLs?.[0] ?? "fallback-image-url.jpg";
//     return html` 
//       <div class="order-item">
//         <div class="item-image">
//           <img src="${imageUrl}" alt="${this.merchItem.name}" />
//         </div>
//         <div class="item-details">
//           <h2>${this.merchItem.name}</h2>
//           <p>${this.merchItem.description}</p>
//           <p class="price">€${this.merchItem.price}</p>
//           ${this.isLoggedIn
//               ? html`<button @click=${this.addItemToCart}>
//                     Toevoegen aan winkelmandje
//                 </button>`
//               : nothing}
//         </div>
//       </div>
//     `;
//   }
//    public async connectedCallback(): Promise<void> {
//     super.connectedCallback();


//     await this.getMerchItems();
// }

// }
// export default OrderItemComponent;
