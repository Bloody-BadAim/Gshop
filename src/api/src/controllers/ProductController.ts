/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable @typescript-eslint/no-unused-vars */
import { Request, Response } from "express";
import { getConnection, queryDatabase } from "../services/databaseService";
import csv from "csv-parser";

export type ProductFormResult = {
    name: string;
    description?: string;
    price: number;
    categoryId: number;
    learn?: string;
    type?: string;
    external_product_image_url: any;
    imagePath: any;
};

export class ProductController {
    /**
     * Fetches all products from the database.
     * @param _req {Request} - The request object.
     * @param res {Response} - The response object.
     * @returns {Promise<void>}
     */
    public async fetchAllProducts(_req: Request, res: Response): Promise<void> {
        let connection: any = null;

        try {
            connection = await getConnection();
            const fetchAllSql: string = "SELECT p.*, c.name as categoryName FROM product p JOIN category c ON p.categoryId = c.id";
            const products: any = await queryDatabase(connection, fetchAllSql);

            res.json(products);
        } catch (error: any) {
            console.error("Failed to fetch products:", error.message, error.stack);
            res.status(500).send("Failed to fetch products.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }

    /**
     * Fetches products by category from the database.
     * @param req {Request} - The request object.
     * @param res {Response} - The response object.
     * @returns {Promise<void>}
     */
    public async fetchProductsByCategory(req: Request, res: Response): Promise<void> {
        let connection: any = null;
        const { categoryId } = req.query;

        try {
            connection = await getConnection();
            const fetchByCategorySql: string = "SELECT p.*, c.name as categoryName FROM product p JOIN category c ON p.categoryId = c.id WHERE p.categoryId = ?";
            const products: any = await queryDatabase(connection, fetchByCategorySql, [Number(categoryId)]);

            res.json(products);
        } catch (error: any) {
            console.error("Failed to fetch products by category:", error.message, error.stack);
            res.status(500).send("Failed to fetch products by category.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }

    /**
     * Fetches products by type from the database.
     * @param req {Request} - The request object.
     * @param res {Response} - The response object.
     * @returns {Promise<void>}
     */
    public async fetchProductsByType(req: Request, res: Response): Promise<void> {
        let connection: any = null;
        const { type } = req.query;

        try {
            connection = await getConnection();
            const fetchByTypeSql: string = "SELECT p.*, c.name as categoryName FROM product p JOIN category c ON p.categoryId = c.id WHERE p.type = ?";
            const products: any = await queryDatabase(connection, fetchByTypeSql, [type]);

            res.json(products);
        } catch (error: any) {
            console.error("Failed to fetch products by type:", error.message, error.stack);
            res.status(500).send("Failed to fetch products by type.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }
    /**
     * Fetches a specific product by ID from the database.
     * @param id {string} - The ID of the product to fetch.
     * @param _req {Request} - The request object.
     * @param res {Response} - The response object.
     * @returns {Promise<void>}
     */
    public async fetchProduct(id: string, _req: Request, res: Response): Promise<void> {
        let connection: any = null;
        try {
            connection = await getConnection();

            const fetchSql: string =
                "SELECT p.*, c.name as categoryName FROM product p JOIN category c ON p.categoryId = c.id WHERE p.id = ?";
            const products: any = await queryDatabase(connection, fetchSql, [id]);

            if (products.length > 0) {
                res.status(200).json(products[0]);
            } else {
                res.status(404).send("Product not found");
            }
        } catch (error) {
            console.error("Failed to fetch product:", error);
            res.status(500).send("Failed to fetch product.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }
    /**
     * Deletes a product by ID from the database.
     * @param req {Request} - The request object, containing the product ID in the parameters.
     * @param res {Response} - The response object.
     * @returns {Promise<void>}
     */
    public async deleteProduct(req: Request, res: Response): Promise<void> {
        const { id } = req.params;

        let connection: any = null;
        try {
            connection = await getConnection();
            await connection.beginTransaction();

            const deleteSql: string = "DELETE FROM product WHERE id = ?";
            await connection.execute(deleteSql, [id]);

            await connection.commit();
            res.status(204).send();
        } catch (error) {
            console.error("Failed to delete product:", error);
            if (connection) {
                await connection.rollback();
            }
            res.status(500).send("Failed to delete product.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }
    /**
     * Updates the details of an existing product in the database.
     * @param req {Request} - The request object, containing the updated product details in the body.
     * @param res {Response} - The response object.
     * @returns {Promise<void>}
     */
    public async addProduct(req: Request, res: Response): Promise<void> {
        const {
            name,
            description,
            price,
            categoryId,
            learn,
            type,
            imagePath,
            external_product_image_url,
        }: ProductFormResult = req.body;
    
        let connection: any = null;
        try {
            connection = await getConnection();
            await connection.beginTransaction();
    
            // Check if a product with the same name and category already exists
            const checkDuplicateSql: string = "SELECT COUNT(*) as count FROM product WHERE name = ? AND categoryId = ?";
            const [duplicateCheckResult]: any = await connection.execute(checkDuplicateSql, [name, categoryId]);
    
            if (duplicateCheckResult[0].count > 0) {
                await connection.rollback();
                res.status(409).json({ message: "Product with the same name and category already exists." });
                return;
            }
    
            // Use provided image path or external URL, or leave them as null
            const finalImagePath: any = imagePath || null;
            const finalExternalImageUrl: any = external_product_image_url || null;
    
            const productInsertSql: string =
                "INSERT INTO product (name, description, price, categoryId, learn, type, imagePath, external_product_image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
            const [productInsertResult]: any = await connection.execute(productInsertSql, [
                name,
                description,
                price,
                categoryId,
                learn,
                type,
                finalImagePath,
                finalExternalImageUrl,
            ]);
            const productId: number = productInsertResult.insertId;
    
            await connection.commit();
            res.status(201).json({ message: "Product added successfully", productId });
        } catch (error) {
            console.error("Failed to add product:", error);
            if (connection) {
                await connection.rollback();
            }
            res.status(500).send("Failed to add product.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }
    
    
    public async updateProductDetails(req: Request, res: Response): Promise<void> {
        const { id, name, description, price, categoryId, learn, type } = req.body;
        const parameters: any[] = [
            name,
            description,
            parseFloat(price),
            parseInt(categoryId, 10),
            learn,
            type,
            id,
        ];

        let connection: any = null;
        try {
            connection = await getConnection();
            const updateSql: string =
                "UPDATE product SET name = ?, description = ?, price = ?, categoryId = ?, learn = ?, type = ? WHERE id = ?";
            await connection.execute(updateSql, parameters);
            res.status(200).send({ message: "Product updated successfully" });
        } catch (error) {
            console.error("Failed to update product:", error);
            res.status(500).send("Failed to update product.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }
    /**
     * Imports products from a CSV file.
     * @param req {Request} - The request object, containing the CSV file.
     * @param res {Response} - The response object.
     * @returns {Promise<void>}
     */
    // eslint-disable-next-line @typescript-eslint/require-await
    public async importCsv(req: Request, res: Response): Promise<void> {
        if (!req.file) {
            res.status(400).send("No file uploaded.");
            return;
        }

        const products: any[] = [];
        const stream: any = require("stream");
        const bufferStream: any = new stream.PassThrough();
        bufferStream.end(req.file.buffer);

        bufferStream
            .pipe(csv())
            .on("data", (row: any) => {
                products.push(row);
            })
            .on("end", async () => {
                let connection: any = null;
                try {
                    connection = await getConnection();
                    await connection.beginTransaction();

                    for (const product of products) {
                        const { name, description, learn, type, demo_link, external_product_image_url } =
                            product;

                        // Provide default values for missing fields
                        const productName:any = name ? name : "";
                        const productDescription: any = description ? description : "";
                        const productLearn: any = learn ? learn : null;
                        const productType: any = type ? type : "";
                        const productDemoLink: any = demo_link ? demo_link : "";
                        let thumbnailUrl: any = external_product_image_url ? external_product_image_url : null;

                        if (!thumbnailUrl && productDemoLink.includes("store.steampowered.com/app/")) {
                            const match: any = productDemoLink.match(/app\/(\d+)\//);
                            if (match) {
                                const appId: any = match[1];
                                thumbnailUrl = `https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/${appId}/header.jpg`;
                            }
                        }

                        const productInsertSql: string =
                            "INSERT INTO product (name, description, price, categoryId, learn, type, demo_link, imagePath, external_product_image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
                        await connection.execute(productInsertSql, [
                            productName,
                            productDescription,
                            49.95,
                            1,
                            productLearn,
                            productType,
                            productDemoLink,
                            null,
                            thumbnailUrl,
                        ]);
                    }

                    await connection.commit();
                    res.status(201).send("CSV import successful.");
                } catch (error) {
                    console.error("Failed to import CSV:", error);
                    if (connection) {
                        await connection.rollback();
                    }
                    res.status(500).send("Failed to import CSV.");
                } finally {
                    if (connection) {
                        await connection.release();
                    }
                }
            })
            .on("error", (error: any) => {
                console.error("Error reading CSV file:", error);
                res.status(500).send("Error reading CSV file.");
            });
    }

    public async saveSelectedImages(req: Request, res: Response): Promise<void> {
        const { selectedImages } = req.body;

        let connection: any = null;
        try {
            connection = await getConnection();
            await connection.beginTransaction();

        
            await connection.execute("DELETE FROM selected_images");


            const insertQuery: string = "INSERT INTO selected_images (image_id) VALUES (?)";
            for (const imageId of selectedImages) {
                await connection.execute(insertQuery, [imageId]);
            }

            await connection.commit();
            res.status(200).send("Selected images saved successfully.");
        } catch (error) {
            console.error("Failed to save selected images:", error);
            if (connection) {
                await connection.rollback();
            }
            res.status(500).send("Failed to save selected images.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }

    public async getSelectedImages(_req: Request, res: Response): Promise<void> {
        let connection: any = null;
        try {
            connection = await getConnection();
            const [results] = await connection.query("SELECT image_id FROM selected_images");
            const selectedImages: any = results.map((row: any) => row.image_id);

            res.status(200).json(selectedImages);
        } catch (error) {
            console.error("Failed to fetch selected images:", error);
            res.status(500).send("Failed to fetch selected images.");
        } finally {
            if (connection) {
                await connection.release();
            }
        }
    }
}
