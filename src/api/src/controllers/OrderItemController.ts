// import { Request, Response } from "express";
// import { getConnection, queryDatabase } from "../services/databaseService";
// import { sendEmail } from "../services/emailService";

// /**
//  * Handles all endpoints related to the Order Item resource
//  */
// export class OrderItemController {
//     /**
//      * Confirm an order by updating its status in the database
//      *
//      * @param req Request object
//      * @param res Response object
//      */
//     public async confirmOrder(req: Request, res: Response): Promise<void> {
//         await sendEmail();

//         // const { orderId } = req.body;

//         // if (!orderId) {
//         //     res.status(400).json({ message: "Order ID is required." });
//         //     return;
//         // }

//         // let connection: any = null;
//         // try {
//         //     connection = await getConnection();
//         //     const updateOrderStatusQuery: string = "UPDATE `order` SET status = 'confirmed' WHERE id = ?";
//         //     const result = await connection.execute(updateOrderStatusQuery, [orderId]);

//         //     if (result[0].affectedRows === 0) {
//         //         res.status(400).json({ message: "Order not found or already confirmed." });
//         //         return;
//         //     }

//         //     res.status(200).json({ message: "Order confirmed successfully." });
//         // } catch (error) {
//         //     console.error("Failed to confirm order:", error);
//         //     res.status(500).json({ message: "Internal server error", error: error });
//         // } finally {
//         //     if (connection) {
//         //         await connection.release();
//         //     }
//         // }
//     }
// }
