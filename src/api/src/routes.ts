/* eslint-disable @typescript-eslint/no-misused-promises */
/* eslint-disable @typescript-eslint/no-misused-promises */
import { Router } from "express";
import { UserController } from "./controllers/UserController";
import { ProductController } from "./controllers/ProductController";
// // import { OrderItemController } from "./controllers/OrderItemController";
import { handleTokenBasedAuthentication } from "./middlewares/authenticationMiddleware";
import multer from "multer";

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });
import { handleTokenBasedAuthentication } from "./middlewares/authenticationMiddleware";

export const router: Router = Router();

const userController: UserController = new UserController();
// const orderItemController: OrderItemController = new OrderItemController();
const productController: ProductController = new ProductController();

// Basic route to check if the API is running
router.get("/", (_, res) => {
    res.send("Hello, this is a simple webshop API.");
});

// User routes
router.post("/users/register", userController.register.bind(userController));
router.post("/users/login", userController.login.bind(userController));
router.get("/users/hello", handleTokenBasedAuthentication, userController.hello.bind(userController));
// router.post("/users/cart/:id", handleTokenBasedAuthentication, userController.addOrderItemToCart.bind(userController));
router.get("/users/logout", userController.logout.bind(userController));

// Product routes
router.post("/products", (req, res, next) => {
    productController.addProduct(req, res).catch(next);
});
// router.get("/orderItems", orderItemController.getAllfake);

router.get("/products", (req, res, next) => {
    const categoryId: any = req.query.categoryId ? req.query.categoryId : null;

    if (categoryId !== null && parseInt(categoryId) !== 1 && parseInt(categoryId) !== 2) {
        res.status(400).send("Invalid categoryId");
    } else {
        productController.fetchAllProducts(req, res, categoryId).catch(next);
    }
});

// eslint-disable-next-line @typescript-eslint/no-misused-promises, @typescript-eslint/require-await
router.get("/product/:id", async (req, res, next): Promise<void> => {
    const productId: string = req.params.id;
    productController.fetchProduct(productId, req, res).catch(next);
});

router.delete("/products/:id", (req, res, next) => {
    productController.deleteProduct(req, res).catch(next);
});

router.put("/products/:id", (req, res, next) => {
    productController.updateProductDetails(req, res).catch(next);
});

// CSV Import route
router.post("/products/import-csv", upload.single("file"), (req, res, next) => {
    productController.importCsv(req, res).catch(next);
});

export default router;
