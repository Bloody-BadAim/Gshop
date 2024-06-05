export type OrderItem = {
    categoryName: string;
    id: number;
    name: string;
    description?: string;
    price: any;
    imageURLs?: string[];
    categoryId: number;
    external_product_image_url: string | null;
};
