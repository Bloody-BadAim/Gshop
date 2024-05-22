export class ProductService {
    /**
     * Get all products
     *
     * @returns A list of all product items when successful, otherwise `undefined`.
     */
    public async getAll(): Promise<any[] | undefined> {
        const response: Response = await fetch(`${viteConfiguration.API_URL}products`, {
            method: "get",
        });

        if (!response.ok) {
            console.error(response);

            return undefined;
        }

        return (await response.json()) as any[];
    }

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
}
