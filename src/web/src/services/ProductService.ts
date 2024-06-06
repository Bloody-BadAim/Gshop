import { OrderItem } from "@shared/types/OrderItem";
import { TokenService } from "./TokenService";
const tokenService: TokenService = new TokenService();
export class ProductService {
    /**
     * Get product by id
     *
     * @returns A product when successful, otherwise `undefined`.
     */
    public async getProduct(id: number): Promise<any[] | undefined> {
        const response: Response = await fetch(`${viteConfiguration.API_URL}product/${id}`, {
            method: "get",
        });

        if (!response.ok) {
            console.error(response);

            return undefined;
        }

        return (await response.json()) as any[];
    }

    /**
     * Get all order items
     *
     * @returns A list of all order items when successful, otherwise `undefined`.
     */
    public async getAll(categoryId?: 1 | 2): Promise<OrderItem[] | undefined> {
        let url: string = `${viteConfiguration.API_URL}products`;

        if (categoryId !== undefined) {
            url += `?categoryId=${categoryId}`;
        }

        const response: Response = await fetch(url, {
            method: "GET",
        });

        if (!response.ok) {
            console.error(response);
            return undefined;
        }

        return (await response.json()) as OrderItem[];
    }
    public async getSelectedImages(): Promise<number[] | undefined> {
        const response: Response = await fetch(`${viteConfiguration.API_URL}selected-images`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: tokenService.getToken() ? `Bearer ${tokenService.getToken()}` : "",
            },
        });

        if (!response.ok) {
            console.error(response);
            return undefined;
        }

        return (await response.json()) as number[];
    }

    public async saveSelectedImages(selectedImages: number[]): Promise<void> {
        const response: Response = await fetch(`${viteConfiguration.API_URL}selected-images`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: tokenService.getToken() ? `Bearer ${tokenService.getToken()}` : "",
            },
            body: JSON.stringify({ selectedImages }),
        });

        if (!response.ok) {
            console.error("Failed to save selected images", response);
            throw new Error("Failed to save selected images");
        }
    }
    public async addProduct(product: OrderItem): Promise<OrderItem | undefined> {
        const token: string | undefined = tokenService.getToken();
        const response: Response = await fetch(`${viteConfiguration.API_URL}products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: token ? `Bearer ${token}` : "",
            },
            body: JSON.stringify(product),
        });

        if (!response.ok) {
            console.error("Failed to add product", response);
            return undefined;
        }

        return response.json();
    }

    public async updateProductDetails(product: OrderItem): Promise<OrderItem | undefined> {
        const token: string | undefined = tokenService.getToken();
        const response: Response = await fetch(`${viteConfiguration.API_URL}products/${product.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
                Authorization: token ? `Bearer ${token}` : "",
            },
            body: JSON.stringify(product),
        });

        if (!response.ok) {
            console.error("Failed to update product", response);
            return undefined;
        }

        return response.json();
    }

    public async uploadCsvFile(file: File): Promise<void> {
        const token: string | undefined = tokenService.getToken();
        const formData: any = new FormData();
        formData.append("file", file);

        const response: Response = await fetch(`${viteConfiguration.API_URL}products/import-csv`, {
            method: "POST",
            headers: {
                Authorization: token ? `Bearer ${token}` : "",
            },
            body: formData,
        });

        if (!response.ok) {
            console.error("Failed to upload CSV file", response);
            throw new Error("Failed to upload CSV file");
        }

        console.log("CSV file uploaded successfully");
    }

    public async deleteProduct(productId: number): Promise<void> {
        const token: string | undefined = tokenService.getToken();
        const response: Response = await fetch(`${viteConfiguration.API_URL}products/${productId}`, {
            method: "DELETE",
            headers: {
                Authorization: token ? `Bearer ${token}` : "",
            },
        });

        if (!response.ok) {
            console.error("Failed to delete product", response);
        }
    }

    public async getAllfake(): Promise<OrderItem[] | undefined> {
        const response: Response = await fetch(`${viteConfiguration.API_URL}orderItems`, {
            method: "get",
        });

        if (!response.ok) {
            console.error(response);

            return undefined;
        }

        return (await response.json()) as OrderItem[];
    }
}
