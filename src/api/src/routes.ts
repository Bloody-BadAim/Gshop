/* eslint-disable @typescript-eslint/no-misused-promises */
import { Router } from "express";
import { UserController } from "./controllers/UserController";
import { ProductController } from "./controllers/ProductController";
import { handleTokenBasedAuthentication } from "./middlewares/authenticationMiddleware";
import multer from "multer";
// import { OrderItemController } from "./controllers/OrderItemController";

const storage: multer.StorageEngine = multer.memoryStorage();
const upload: multer.Multer = multer({ storage: storage });

export const router: Router = Router();

const userController: UserController = new UserController();
const productController: ProductController = new ProductController();
// const orderItemController: OrderItemController = new OrderItemController();

router.get("/", (_, res) => {
    res.send("Hello, this is a simple webshop API.");
});

router.post("/users/register", userController.register.bind(userController));
router.post("/users/login", userController.login.bind(userController));
router.get("/users/hello", handleTokenBasedAuthentication, userController.hello.bind(userController));
router.get("/users/logout", userController.logout.bind(userController));
router.get("/user", userController.getUserData.bind(userController));
router.put("/user/update", userController.updateUserData.bind(userController));
router.delete("/user/delete", userController.deleteUser.bind(userController));

router.post("/products", (req, res, next) => {
    productController.addProduct(req, res).catch(next);
});

router.get("/products", (req, res, next) => {
    productController.fetchAllProducts(req, res).catch(next);
});

router.get("/products/category", (req, res, next) => {
    productController.fetchProductsByCategory(req, res).catch(next);
});

router.get("/products/type", (req, res, next) => {
    productController.fetchProductsByType(req, res).catch(next);
});

router.get("/product/:id", (req, res, next) => {
    const productId: string = req.params.id;
    productController.fetchProduct(productId, req, res).catch(next);
});

router.delete("/products/:id", (req, res, next) => {
    productController.deleteProduct(req, res).catch(next);
});

router.put("/products/:id", (req, res, next) => {
    productController.updateProductDetails(req, res).catch(next);
});

router.post("/products/import-csv", upload.single("file"), (req, res, next) => {
    productController.importCsv(req, res).catch(next);
});

router.post("/selected-images", (req, res, next) => {
    productController.saveSelectedImages(req, res).catch(next);
});

router.get("/selected-images", (req, res, next) => {
    productController.getSelectedImages(req, res).catch(next);
});

// router.post("/confirm-order", (req, res, next) => {
//     // orderItemController.confirmOrder(req, res).catch(next);
// });

export default router;
