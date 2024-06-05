import { LitElement, html, css, TemplateResult } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { ProductService } from "../../services/ProductService";

type LoadOrderItemsFunction = () => void;

@customElement("csv-import-modal")
export class CsvImportModal extends LitElement {
    @property({ type: Boolean }) public open: boolean = false;

    @property({ type: Function })
    public loadOrderItems!: LoadOrderItemsFunction;

    @state()
    private file: File | null = null;

    @state()
    private fileName: string = "";

    private productService: ProductService = new ProductService();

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
        form {
            display: flex;
            flex-direction: column;
        }
        input[type="file"] {
            display: none;
        }
        label[for="csvFile"] {
            background-color: #4a4fbf;
            color: white;
            border: none;
            padding: 10px;
            cursor: pointer;
            margin-top: 20px;
            transition: background-color 0.3s, transform 0.3s;
            font-size: 16px;
            border-radius: 5px;
            text-align: center;
        }
        label[for="csvFile"]:hover {
            background-color: #373e98;
        }
        .file-name {
            margin-top: 10px;
            font-size: 14px;
            color: #333;
        }
        button {
            background-color: #4a4fbf;
            color: white;
            border: none;
            padding: 10px;
            cursor: pointer;
            margin-top: 20px;
            transition: background-color 0.3s, transform 0.3s;
            font-size: 16px;
            border-radius: 5px;
        }
        button:hover {
            background-color: #373e98;
        }

        .file-name {
            margin-top: 10px;
            font-size: 14px;
            color: #333;
            background-color: #f4f4f9;
            padding: 5px 10px;
            border-radius: 5px;
            border: 1px solid #ddd;
            display: inline-block;
            max-width: 100%;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
    `;

    private handleFileUpload(event: Event): void {
        const input: HTMLInputElement = event.target as HTMLInputElement;
        if (input.files && input.files.length > 0) {
            this.file = input.files[0];
            this.fileName = this.file.name;
        }
    }

    private async handleImport(): Promise<void> {
        if (this.file) {
            try {
                await this.productService.uploadCsvFile(this.file);

                alert("CSV file uploaded successfully");

                this.loadOrderItems();
            } catch (error) {
                console.error("Failed to upload CSV file", error);
                alert("Failed to upload CSV file");
            }
        } else {
            alert("Please select a file first");
        }
        this.closeModal();
    }

    private closeModal(): void {
        this.dispatchEvent(new CustomEvent("modal-closed", { bubbles: true, composed: true }));
    }

    public render(): TemplateResult {
        return this.open
            ? html`
                  <div class="modal">
                      <div class="modal-content">
                          <span class="close" @click="${this.closeModal}">&times;</span>
                          <h2>Import Products from CSV</h2>
                          <form>
                              <label for="csvFile">Choose CSV file</label>
                              <input
                                  type="file"
                                  id="csvFile"
                                  name="csvFile"
                                  @change="${this.handleFileUpload}"
                                  accept=".csv"
                                  required
                              />
                              <span class="file-name">${this.fileName}</span>
                              <button type="button" @click="${this.handleImport}">Import</button>
                          </form>
                      </div>
                  </div>
              `
            : html``;
    }
}
