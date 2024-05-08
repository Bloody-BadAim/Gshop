import { Request, Response } from "express";

/**
 * Handles all endpoints related to the Product resource
 */
export class ProductController {
    /**
     *
     * @param req Request object
     * @param res Response object
     */
    public testProduct(req: Request, res: Response): void {
        res.json({ data: "test" });
    }
}
