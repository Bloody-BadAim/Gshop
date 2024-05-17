import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";

@customElement("modal-component")
export class ModalComponent extends LitElement {
  @property({ type: Boolean }) public open = false;

  public static styles = css`
    :host {
      display: block;
    }
    .modal {
      display: none;
      position: fixed;
      z-index: 1;
      left: 0;
      top: 0;
      width: 100%;
      height: 100%;
      overflow: auto;
      background-color: rgb(0,0,0);
      background-color: rgba(0,0,0,0.4);
      padding-top: 60px;
    }
    .modal-content {
      background-color: #fefefe;
      margin: 5% auto;
      padding: 20px;
      border: 1px solid #888;
      width: 80%;
    }
    .close {
      color: #aaa;
      float: right;
      font-size: 28px;
      font-weight: bold;
    }
    .close:hover,
    .close:focus {
      color: black;
      text-decoration: none;
      cursor: pointer;
    }
    :host([open]) .modal {
      display: block;
    }
  `;

  private closeModal(): void {
    this.open = false;
    const event: CustomEvent<unknown> = new CustomEvent("modal-closed", { bubbles: true, composed: true });
    this.dispatchEvent(event);
  }

  public render(): TemplateResult {
    return html`
      <div class="modal">
        <div class="modal-content">
          <span class="close" @click="${this.closeModal}">&times;</span>
          <slot></slot>
        </div>
      </div>
    `;
  }
}
